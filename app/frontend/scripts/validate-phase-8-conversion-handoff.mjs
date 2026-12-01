import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';
const cases=[['/book','BookingPage','booking_request_handoff'],['/ar/book','ArabicBookingPage','booking_request_handoff'],['/contact','Contact','contact_request_handoff'],['/ar/contact','ArabicContactPage','contact_request_handoff']];
for(const [route,name,event] of cases){
 const slug=route.slice(1),file=[slug+'.html',slug+'/index.html'].map(p=>path.join('dist',p)).find(p=>fs.existsSync(p));
 assert.ok(file,'Missing '+route);
 const $=load(fs.readFileSync(file,'utf8'));
 const form=$('main form');
 assert.equal(form.length,1,route+' semantic form');
 assert.ok(form.find('button[type="submit"]').length,route+' submission control');
 assert.ok(form.find('[role="status"],[aria-live="polite"]').length,route+' accessible feedback');
 if(event==='booking_request_handoff'){
  const fields = form.find('input, select, textarea');
  assert.equal(fields.length, 4, route + ' booking field count');
  assert.deepEqual(fields.map((_, field) => $(field).attr('name')).get().sort(),
    ['deviceModel', 'issue', 'location', 'preferredPickup'], route + ' booking field names');
  assert.equal(fields.filter('[required]').length, 0, route + ' booking fields remain optional');

  form.find('button, input, select, textarea').each((_, element) => {
    const control = $(element);
    const disabledByFieldset = control.parents('fieldset[disabled]').toArray().some((fieldset) =>
      $(fieldset).children('legend').first().find(control).length === 0,
    );
    assert.ok(control.is('[disabled]') || disabledByFieldset, route + ' prerendered booking control must be disabled');
  });

  const instructions = form.find('[data-booking-handoff-instruction]');
  const submit = form.find('button[type="submit"]');
  assert.equal(instructions.length, 1, route + ' send/confirmation instruction');
  assert.equal(submit.length, 1, route + ' booking submission control');
  const instructionsId = instructions.attr('id');
  assert.ok(instructionsId && submit.attr('aria-describedby')?.split(/\s+/).includes(instructionsId),
    route + ' submit control must reference the handoff instructions');

  const fallback = $('main [data-booking-contact-fallback]');
  const officialPhone = '96555301913';
  assert.equal(fallback.length, 1, route + ' booking contact fallback');
  assert.equal(fallback.parents('form').length, 0, route + ' booking fallback must be outside the form');
  assert.equal(fallback.find(`a[href="https://wa.me/${officialPhone}"]`).length, 1,
    route + ' fallback must link to the official WhatsApp number without prefilled text');
  assert.equal(fallback.find(`a[href="tel:+${officialPhone}"]`).length, 1,
    route + ' fallback must link to the official phone number');
 }
 const source=fs.readFileSync(path.join('src/pages',name+'.tsx'),'utf8');
 assert.ok(source.includes("trackConversion('"+event+"'"),route+' dedicated handoff');
 assert.ok(source.includes("trackConversion('whatsapp_click'"),route+' existing GA contact event');
 assert.ok(!source.includes("trackConversion('booking_complete'"),route+' must not report confirmed booking');
 const start=source.indexOf("trackConversion('"+event+"'");
 const payload=source.slice(start,source.indexOf('});',start)+3);
 assert.ok(!/location_context:|formData\\.|enquiry\\.|message:|symptoms:|location:|deviceModel:|issue:/.test(payload),route+' no raw form data');
 assert.ok(source.includes('handoffWhatsApp('),route+' normalized WhatsApp handoff');
}
console.log('Phase 8.6 conversion measurement: four bilingual forms, separate handoff intents, accessible feedback and privacy-safe payloads passed.');
