import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';
const bookingFieldNames = ['deviceModel', 'issue', 'location', 'preferredPickup'];
const cases = [
  ['/book', 'BookingPage', 'booking_request_handoff', bookingFieldNames],
  ['/ar/book', 'ArabicBookingPage', 'booking_request_handoff', bookingFieldNames],
  ['/contact', 'Contact', 'contact_request_handoff', ['device', 'name', 'pickupArea', 'symptoms']],
  ['/ar/contact', 'ArabicContactPage', 'contact_request_handoff', ['area', 'device', 'fault', 'name']],
];
for(const [route,name,event,fieldNames] of cases){
 const slug=route.slice(1),file=[slug+'.html',slug+'/index.html'].map(p=>path.join('dist',p)).find(p=>fs.existsSync(p));
 assert.ok(file,'Missing '+route);
 const $=load(fs.readFileSync(file,'utf8'));
 const form=$('main form');
 assert.equal(form.length,1,route+' semantic form');
 assert.ok(form.find('[role="status"],[aria-live="polite"]').length,route+' accessible feedback');
 const isBooking = event === 'booking_request_handoff';
 const fields = form.find('input, select, textarea');
 assert.equal(fields.length, 4, route + ' form field count');
 assert.deepEqual(fields.map((_, field) => $(field).attr('name')).get().sort(), fieldNames, route + ' form field names');
 assert.equal(fields.filter('[required]').length, isBooking ? 0 : 4,
   route + (isBooking ? ' booking fields remain optional' : ' contact fields remain required'));

 form.find('button, input, select, textarea').each((_, element) => {
   const control = $(element);
   const disabledByFieldset = control.parents('fieldset[disabled]').toArray().some((fieldset) =>
     $(fieldset).children('legend').first().find(control).length === 0,
   );
   assert.ok(control.is('[disabled]') || disabledByFieldset, route + ' prerendered form control must be disabled');
 });

 const instructions = form.find(isBooking ? '[data-booking-handoff-instruction]' : '[data-contact-handoff-instruction]');
 const submit = form.find('button[type="submit"]');
 assert.equal(instructions.length, 1, route + ' send/confirmation instruction');
 assert.equal(submit.length, 1, route + ' submission control');
 const instructionsId = instructions.attr('id');
 assert.ok(instructionsId && submit.attr('aria-describedby')?.split(/\s+/).includes(instructionsId),
   route + ' submit control must reference the handoff instructions');

 const fallback = $('main').find(isBooking ? '[data-booking-contact-fallback]' : '[data-contact-fallback]');
 const officialPhone = '96555301913';
 assert.equal(fallback.length, 1, route + ' contact fallback');
 assert.equal(fallback.parents('form').length, 0, route + ' contact fallback must be outside the form');
 assert.equal(fallback.find(`a[href="https://wa.me/${officialPhone}"]`).length, 1,
   route + ' fallback must link to the official WhatsApp number without prefilled text');
 assert.equal(fallback.find(`a[href="tel:+${officialPhone}"]`).length, 1,
   route + ' fallback must link to the official phone number');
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
