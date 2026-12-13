import { Link } from 'react-router-dom';
import { getWarrantyLabel, KCROC_POLICY } from '../constants/businessPolicy';
import { useAnalytics } from '../core/analytics/AnalyticsProvider';
import { buildWhatsAppLink } from '../utils/whatsappIntent';
import './ValorantDiagnostics.css';

const errorCheckId = 'valorant-error-check';
const bootCheckId = 'valorant-boot-check';

export function ValorantSymptomChoices({ ar }: { ar: boolean }) {
  const { trackConversion } = useAnalytics();
  const t = (en: string, kuwaiti: string) => ar ? kuwaiti : en;
  const choices = [
    {
      id: errorCheckId,
      event: 'valorant_vanguard_error',
      title: t('Windows starts, but VALORANT shows a VAN error', 'ويندوز يشتغل، بس فالورانت تطلع خطأ VAN'),
      description: t('Seeing VAN 9001 or VAN 9003? Check what Windows reports for TPM 2.0 and Secure Boot before changing BIOS settings.', 'يطلع لك VAN 9001 أو VAN 9003؟ شيّك على حالة TPM 2.0 والسكيور بوت من ويندوز قبل لا تغيّر إعدادات البيوس.'),
      jump: t('Find your VAN code', 'شوف شنو يعني رمز VAN'),
      action: t('Send your VAN code on WhatsApp', 'دز رمز VAN على واتساب'),
      message: t(
        'Hi KCROC, Windows starts but Vanguard blocks VALORANT. Full VAN code or message: ____. Laptop or motherboard model: ____. Windows version: ____. Pickup area in Kuwait: ____.',
        'السلام عليكم، ويندوز يشتغل بس فانغارد يمنع تشغيل فالورانت. رمز VAN أو نص الرسالة كامل: ____. موديل اللابتوب أو المذربورد: ____. إصدار ويندوز: ____. منطقة الاستلام بالكويت: ____.'
      ),
    },
    {
      id: bootCheckId,
      event: 'valorant_boot_failure',
      title: t('Windows stopped booting after a BIOS change', 'ويندوز ما قام يقلع عقب تغيير بالبيوس'),
      description: t('If the screen went black or the PC keeps returning to BIOS after changing Secure Boot or CSM, pause further changes.', 'إذا الشاشة صارت سودة أو الجهاز كل مرة يرد للبيوس عقب تغيير السكيور بوت أو CSM، وقف أي تغييرات ثانية.'),
      jump: t('See what to check before changing BIOS again', 'شوف شنو تتأكد منه قبل لا تغيّر البيوس مرة ثانية'),
      action: t('Send your boot symptoms on WhatsApp', 'دز تفاصيل مشكلة الإقلاع على واتساب'),
      message: t(
        'Hi KCROC, Windows stopped booting after a BIOS change. Last setting changed (Secure Boot, CSM or other): ____. Screen now (black, returns to BIOS or shows an error): ____. Does the manufacturer logo appear? ____. Laptop or motherboard model: ____. Pickup area in Kuwait: ____.',
        'السلام عليكم، ويندوز وقف يقلع عقب تغيير بالبيوس. آخر إعداد غيّرته (السكيور بوت أو CSM أو غيره): ____. شنو يطلع الحين (شاشة سودة أو يرد للبيوس أو رسالة خطأ): ____. يطلع شعار الشركة أول التشغيل؟ ____. موديل اللابتوب أو المذربورد: ____. منطقة الاستلام بالكويت: ____.'
      ),
    },
  ];

  return (
    <section className="val-choices" aria-labelledby="valorant-symptom-title">
      <div className="kcroc-repair-container">
        <h2 id="valorant-symptom-title">{t('What happens when you start your PC?', 'شنو يصير لما تشغّل جهازك؟')}</h2>
        <div className="val-choices-grid">
          {choices.map(({ id, event, title, description, jump, action, message }) => (
            <article key={id}>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="val-choice-actions">
                <a href={'#' + id} onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  requestAnimationFrame(() => {
                    const heading = document.getElementById(id);
                    heading?.focus({ preventScroll: true });
                    heading?.scrollIntoView({ block: 'start', behavior: 'instant' });
                  });
                }}>{jump}</a>
                <a
                  className="val-choice-whatsapp"
                  href={buildWhatsAppLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversion('whatsapp_click', { cta_name: event, button_position: 'service_symptom' })}
                >{action}</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

type Row = [string, string, string];

function Comparison({ id, title, headings, rows }: { id?: string; title: string; headings: Row; rows: Row[] }) {
  return <div className="val-comparison">
    <h2 id={id} tabIndex={id ? -1 : undefined}>{title}</h2>
    <table aria-label={title}>
      <thead><tr>{headings.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{rows.map(([name, ...values]) => <tr key={name}>
        <th scope="row"><bdi>{name}</bdi></th>
        {values.map((value, i) => <td key={i}><strong aria-hidden="true">{headings[i+1]}</strong>{value}</td>)}
      </tr>)}</tbody>
    </table>
  </div>;
}

export function ValorantDiagnostics({ ar }: { ar: boolean }) {
  const t = (en: string, kuwaiti: string) => ar ? kuwaiti : en;
  const rows: Row[] = [
    ['VAN 9001', t('Vanguard cannot detect an enabled TPM 2.0.', 'فانغارد ما قدر يتعرّف على وحدة حماية مفعّلة بإصدار 2.0.'), t('Read readiness and Specification Version in tpm.msc, then check Intel PTT or AMD fTPM.', 'نراجع الجاهزية والإصدار في tpm.msc ونشيّك على Intel PTT أو AMD fTPM.')],
    ['VAN 9003', t('Secure Boot is inactive. A BIOS toggle alone can be misleading.', 'السكيور بوت مو شغّال حتى لو الخيار مفعّل بالبيوس.'), t('Compare msinfo32 with UEFI mode, Setup Mode and the enrolled Platform Key. STATUS_SB_POLICY needs a separate key review.', 'نقارن حالة msinfo32 بوضع UEFI ومفتاح المنصة. إذا ظهر STATUS_SB_POLICY نراجع مفاتيح التحقق حتى لو السكيور بوت شغّال.')],
    ['VAN 1067', t('Vanguard had a startup or connection problem. This code alone cannot diagnose firmware.', 'صار خلل بتشغيل فانغارد أو اتصاله. الرمز بروحه ما يثبت إن البيوس فيه عطل.'), t('Restart the client and PC first. If it recurs, check Vanguard startup and follow Riot’s steps before considering BIOS work.', 'جرّب تعيد تشغيل البرنامج والجهاز أول. إذا تكرر، نفحص تشغيل فانغارد ونتبع خطوات رايوت قبل أي شغل بالبيوس.')],
    ['VAN 9005', t('Virtualization-based Security (VBS) needs compatible UEFI and TPM 2.0.', 'الحماية القائمة على المحاكاة الافتراضية تحتاج UEFI متوافق ووحدة TPM 2.0.'), t('Check the Windows build, VBS status, boot mode and TPM together.', 'نطابق إصدار ويندوز وحالة VBS مع وضع الإقلاع وجاهزية وحدة الحماية.')],
    ['VAN: RESTRICTION: 5', t('Memory Integrity (HVCI) cannot start. A driver may be incompatible.', 'تكامل الذاكرة ما يشتغل، وممكن السبب تعريف غير متوافق.'), t('Check Core Isolation, blocked drivers and CPU virtualization. For other restrictions we follow the exact message, including IOMMU if requested.', 'نفحص عزل النواة والتعريفات والمحاكاة الافتراضية بالمعالج. للقيود الثانية نتبع نص الرسالة ونفحص IOMMU إذا مطلوب.')],
    [t('Back to BIOS after disabling CSM','كل تشغيل يرجعك للبيوس عقب تعطيل CSM'), t('A legacy MBR installation or missing Windows Boot Manager entry can stop UEFI startup.', 'ممكن القرص بنظام MBR أو خيار Windows Boot Manager مو موجود.'), t('Verify drive detection, BitLocker and partition layout before discussing EFI repair or a validated MBR-to-GPT conversion.', 'نتأكد إن القرص ظاهر ونراجع التشفير والتقسيم قبل اقتراح تصليح EFI أو التحويل من MBR إلى GPT بعد التحقق.')],
    [t('Black screen after Secure Boot','شاشة سودة عقب تفعيل السكيور بوت'), t('No logo calls for a different check from a blank screen after the Windows logo.', 'إذا ما يطلع شعار المذربورد يختلف الفحص عن السواد عقب شعار ويندوز.'), t('Check power-on self-test, display initialization and firmware compatibility. Assess recovery only if those checks point to firmware.', 'نفحص بدء التشغيل وتهيئة الصورة وتوافق الفيرموير. ندرس استعادة البيوس إذا الفحص دلّ على خلل فيه.')]
  ];
  return <section className="val-checks"><div className="kcroc-repair-container">
    <Comparison id={errorCheckId} title={t('Which error do you see?', 'شنو رمز الخطأ اللي يطلع لك؟')} headings={[t('Error or symptom','الرمز أو العارض'),t('What it suggests','شنو ممكن يعني؟'),t('First check','أول خطوة')]} rows={rows} />
    <Link to={ar ? '/guides/ar/valorant-van-9001-9003' : '/guides/valorant-van-9001-9003'}>{t('Check TPM and Secure Boot in Windows before booking','شيّك على وحدة الحماية والسكيور بوت بويندوز قبل الحجز')}</Link>
    <aside>
      <h2 id={bootCheckId} tabIndex={-1}>{t('Before changing another BIOS setting', 'قبل لا تغيّر إعداد ثاني بالبيوس')}</h2>
      <ul>
        <li>{t('No logo? Stop changing keys or clearing CMOS. Tell us whether you ever see the board logo.', 'ما يطلع الشعار؟ لا تغيّر المفاتيح أو تصفّر CMOS. قول لنا إذا يطلع شعار المذربورد ولو للحظة.')}</li>
        <li>{t('If Windows stopped booting after a CSM change, leave the partitions intact. Formatting is a separate decision.', 'إذا ويندوز وقف عقب تغيير CSM خلّ الأقسام مثل ما هي. الفورمات قرار منفصل.')}</li>
        <li>{t('Keep the 48-digit BitLocker key on another device. Never send it in a photo or message.', 'احتفظ بمفتاح استرداد BitLocker المكوّن من 48 رقم على جهاز ثاني. لا تدزّه بصورة أو رسالة.')}</li>
        <li>{t('A firmware update needs stable power and a file matched to the exact board revision. Interrupting a flash can prevent startup.', 'تحديث البيوس يحتاج كهرباء ثابتة وملف مطابق لإصدار المذربورد. انقطاع التحديث ممكن يمنع التشغيل.')}</li>
      </ul>
    </aside>
    <Link to={ar ? '/ar/windows-wont-boot-kuwait' : '/windows-wont-boot-kuwait'}>
      {t('See Windows startup and Automatic Repair checks', 'شوف خطوات فحص إقلاع ويندوز والإصلاح التلقائي')}
    </Link>
    <Comparison title={t('Which model should you send?', 'أي موديل تدز لنا؟')} headings={[t('Device','الجهاز'),t('Examples','أمثلة'),t('What matters','شنو نحتاج نتأكد منه؟')]} rows={[
      [t('Desktop motherboard','مذربورد البي سي'),'MSI PRO / MAG / MPG / MEG · ASUS Prime / TUF / ROG · Gigabyte AORUS · ASRock Pro / Steel Legend / Phantom Gaming',t('Board revision, BIOS version, firmware TPM support, UEFI graphics initialization (GOP) and Secure Boot keys.', 'إصدار اللوحة والبيوس ودعم وحدة الحماية وتهيئة الصورة في UEFI ومفاتيح السكيور بوت.')],
      [t('Gaming laptop','لابتوب قيمنق'),'ASUS ROG / TUF · MSI Katana / Cyborg / Stealth / Raider · Lenovo Legion / LOQ / IdeaPad Gaming · HP OMEN / Victus · Acer Nitro / Predator · Dell G Series / Alienware',t('Full model code, manufacturer firmware, encryption and EFI boot partition. Hide the serial number.', 'رقم الموديل الكامل وتحديث الشركة والتشفير وقسم الإقلاع. غطّ الرقم التسلسلي.')]
    ]}/>
    <p>{t('KCROC is an independent Hawalli repair lab for out-of-warranty devices. We have no affiliation with Riot Games, Microsoft or the listed brands. For another game, send its exact security message. Requirements vary.', 'مختبرنا مستقل بحولي للأجهزة خارج الكفالة، وما نمثّل رايوت أو مايكروسوفت أو الماركات المذكورة. إذا المشكلة بلعبة ثانية دز نص الرسالة لأن المتطلبات تختلف.')}</p>
  </div></section>;
}

export function ValorantPricing({ ar }: { ar: boolean }) {
  const t = (en: string, kuwaiti: string) => ar ? kuwaiti : en;
  return <section className="val-checks"><div className="kcroc-repair-container">
    <Comparison title={t('How much will the fix cost?', 'جم يكلف التصليح؟')} headings={[t('Work','الشغل'),t('When it applies','متى تحتاجه؟'),t('Price guide','السعر الإرشادي')]} rows={[
      [t('Initial check','الفحص الأولي'),t('TPM, boot mode, disk layout and encryption status.', 'وحدة الحماية ووضع الإقلاع وتقسيم القرص والتشفير.'),t('Free','مجاني')],
      [t('VALORANT setup','ضبط إعدادات فالورانت'),t('Supported TPM, Secure Boot or Windows security configuration.', 'ضبط وحدة الحماية والسكيور بوت أو حماية ويندوز حسب دعم الجهاز.'),t('Quote after diagnosis','عرض سعر عقب الفحص')],
      [t('BIOS recovery','استعادة البيوس'),t('Only for confirmed firmware faults on supported models. A black screen alone does not qualify.', 'إذا تأكد عطل الفيرموير والموديل مدعوم. الشاشة السودة بروحها ما تكفي.'),t('20–40 KWD','من 20 إلى 40 د.ك')],
      [t('Windows installation','تنزيل ويندوز'),t('Standard labour only if needed and approved. Licence and hardware are separate.', 'أجرة العمل العادي عند الحاجة وبموافقتك. الترخيص والقطع منفصلة.'),t('10–15 KWD','من 10 إلى 15 د.ك')]
    ]}/>
    <p>{t(`We confirm the total before paid work. No Fix, No Fee and the ${getWarrantyLabel()} on covered repairs apply under our terms.`, `نأكد لك المبلغ كامل قبل أي شغل مدفوع. إذا ما صلحنا ما تدفع، وضمان ${KCROC_POLICY.warranty.durationDays} يوم على التصليحات المشمولة حسب الشروط.`)}</p>
    <Link to={ar ? '/ar/pricing' : '/pricing'}>{t('Check repair prices and terms','راجع الأسعار وشروط التصليح')}</Link>
  </div></section>;
}
