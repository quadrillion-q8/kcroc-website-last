import { Link, useLocation } from 'react-router-dom';
import { SEOEngine } from '../core/components/StandaloneSEOEngine';
import { isArabicPath } from '../utils/locale';

export default function ValorantGuide() {
  const ar = isArabicPath(useLocation().pathname);
  const t = (en: string, arabic: string) => ar ? arabic : en;
  const cases = [
    ['VAN 9001', t('Check TPM readiness and version in step 1.', 'شيّك على جاهزية وحدة الحماية وإصدارها بالخطوة الأولى.')],
    ['VAN 9003', t('Check the active Secure Boot state in step 2.', 'تأكد إن السكيور بوت شغّال فعلياً بالخطوة الثانية.')],
    ['VAN 9005', t('Check both steps and record the Virtualization-based Security status in System Information.', 'طبّق الخطوتين وسجّل حالة الحماية القائمة على المحاكاة الافتراضية (VBS) بمعلومات النظام.')],
    ['VAN 9090', t('TPM initialization failed. Restart and check readiness again. Do not clear TPM.', 'تعذّرت تهيئة وحدة الحماية. أعد التشغيل وشيّك على الجاهزية مرة ثانية. لا تصفّر الوحدة.')],
    ['STATUS_SB_POLICY', t('Secure Boot can be on while verification fails. Review factory key guidance for your exact board before touching any keys.', 'ممكن السكيور بوت يكون شغّال بس التحقق يفشل. راجع تعليمات مفاتيح المصنع لموديلك قبل أي تغيير.')],
    ['RESTRICTION: 5', t('Check Windows Security → Device security → Core isolation → Memory integrity. Record any incompatible driver listed.', 'افتح أمن ويندوز، ثم أمان الجهاز، ثم عزل النواة وتكامل الذاكرة. سجّل اسم أي تعريف غير متوافق.')]
  ];
  return <>
    <SEOEngine entityId={ar ? 'guide-valorant-ar' : 'guide-valorant'} />
    <article lang={ar ? 'ar' : 'en'} dir={ar ? 'rtl' : 'ltr'} className="bg-[#faf8f3] text-[#202529]">
      <div className="mx-auto max-w-4xl px-5 py-10 sm:px-10 sm:py-16 text-lg leading-8 [overflow-wrap:anywhere] [&_a]:underline [&_a]:underline-offset-4 [&_a]:text-[#803912] [&_a]:inline-flex [&_a]:items-center [&_a]:min-h-12 [&_h1]:text-[#202529] [&_h2]:text-[#202529] [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-10 [&_h2]:mb-4 [&_p]:mb-4">
        <Link to="/guides">{t('Technical guides','الأدلة التقنية')}</Link>
        <h1 className="my-5 text-3xl sm:text-5xl font-bold leading-tight">{t('VALORANT VAN 9001 and VAN 9003: What to check in Windows','حل أخطاء فالورانت VAN 9001 وVAN 9003 في ويندوز')}</h1>
        <p>{t('VAN 9001 points to TPM 2.0. VAN 9003 points to Secure Boot. VALORANT requires both on Windows 11. Start with these read-only checks before opening the BIOS.', 'خطأ VAN 9001 يخص وحدة الحماية TPM 2.0، وخطأ VAN 9003 يخص السكيور بوت. فالورانت تحتاج الاثنين على ويندوز 11. تقدر تفحصهم من ويندوز من غير ما تغيّر إعدادات البيوس.')}</p>
        <aside className="border-s-4 border-[#934b24] ps-4 font-semibold">{t('Already stuck in BIOS? Stop here. Photograph the boot settings, keep your BitLocker recovery key private and avoid formatting or switching storage modes.', 'إذا جهازك يفتح البيوس بدل ويندوز، وقف هني. صوّر إعدادات الإقلاع واحتفظ بمفتاح استرداد BitLocker عندك. لا تفرمت ولا تغيّر وضع التخزين.')}</aside>
        <h2>{t('1. Is TPM ready?', '١. وحدة الحماية جاهزة؟')}</h2>
        <p>{t('Press Windows + R, enter ', 'اضغط زر ويندوز مع R واكتب ')}<bdi>tpm.msc</bdi>{t(' and press Enter. Look for a ready status and Specification Version 2.0. Manufacturer Version is a different field.', ' واضغط Enter. تأكد إن الحالة جاهزة وإن خانة Specification Version فيها 2.0. انتبه، رقم إصدار الشركة المصنّعة شي ثاني.')}</p>
        <p>{t('If no compatible TPM appears, look up the exact model in the manufacturer’s manual. Intel PTT and AMD fTPM are common names for firmware TPM. A missing entry alone does not mean you need a physical module.', 'إذا ويندوز ما لقى وحدة متوافقة، راجع دليل موديل جهازك. ممكن تلقاها باسم Intel PTT أو AMD fTPM. عدم ظهورها بروحه ما يعني إنك تحتاج تشتري قطعة.')}</p>
        <h2>{t('2. Is Secure Boot actually on?', '٢. السكيور بوت شغّال فعلاً؟')}</h2>
        <p>{t('Press Windows + R and run ', 'اضغط ويندوز مع R وشغّل ')}<bdi>msinfo32</bdi>{t('. In System Summary, record BIOS Mode and Secure Boot State.', '. من ملخص النظام سجّل القيمتين BIOS Mode وSecure Boot State.')}</p>
        <ul className="list-disc ps-6 space-y-3">
          <li><bdi>UEFI / On</bdi> — {t('Windows confirms Secure Boot. If the error persists, compare the full message below.', 'ويندوز أكد إن السكيور بوت شغّال. إذا المشكلة مستمرة قارن الرسالة بالقائمة تحت.')}</li>
          <li><bdi>UEFI / Off</bdi> — {t('Check the manufacturer’s Secure Boot instructions. Recheck this field after restarting.', 'راجع تعليمات الشركة لتفعيل السكيور بوت وشيّك على نفس الخانة عقب إعادة التشغيل.')}</li>
          <li><bdi>Legacy / Unsupported</bdi> — {t('Do not disable CSM blindly. Open Disk Management and check the system disk’s Properties → Volumes → Partition style. An MBR installation may need a planned GPT conversion before UEFI boot.', 'لا تطفّي CSM عشوائياً. افتح إدارة الأقراص، واختَر خصائص قرص النظام ثم وحدات التخزين وشوف نمط التقسيم. إذا كان MBR ممكن تحتاج تحويل مدروس إلى GPT قبل الإقلاع بنظام UEFI.')}</li>
        </ul>
        <h2>{t('Match the complete Vanguard message','طابق رسالة فانغارد كاملة')}</h2>
        <dl>{cases.map(([code, advice]) => <div key={code} className="border-t border-stone-300 py-4 grid gap-2 sm:grid-cols-[13rem_1fr]">
          <dt className="font-bold"><bdi dir="ltr">{code}</bdi></dt><dd>{advice}</dd>
        </div>)}</dl>
        <p>{t('For other restrictions, record the requested feature, such as IOMMU, and run winver to compare your Windows build with the message. Follow Riot’s instructions for that exact code. VAL and VAN codes have different meanings.', 'إذا طلع قيد ثاني، سجّل اسم الخاصية المطلوبة مثل IOMMU وشغّل winver عشان تقارن إصدار ويندوز بالمطلوب. اتبع تعليمات رايوت لنفس الرمز، لأن VAL غير VAN.')}</p>
        <h2>{t('Before a firmware change','قبل أي تعديل بالبيوس')}</h2>
        <p>{t('Back up files and make sure you can retrieve your BitLocker recovery key from another device. Follow Microsoft and the manufacturer’s instructions for suspending protection when required. Resume it after the update. Restart, repeat both checks and launch the game again.', 'خذ نسخة احتياطية وتأكد إنك تقدر توصل لمفتاح استرداد BitLocker من جهاز ثاني. اتبع تعليمات مايكروسوفت والشركة لتعليق الحماية إذا لزم، وفعّلها عقب التحديث. أعد التشغيل وكرر الفحصين وجرّب اللعبة.')}</p>
        <p>{t('If Windows reports both checks correctly and the same message returns, save a cropped screenshot and contact Riot Support. For boot or firmware work in Kuwait, send the model and error only.', 'إذا الفحصين سليمين ونفس الرسالة ترجع، خذ صورة للخطأ من غير بياناتك وراجع دعم رايوت. إذا تحتاج فحص البيوس أو الإقلاع بالكويت دز الموديل والخطأ بس.')}</p>
        <Link to={(ar ? '/ar' : '') + '/valorant-tpm-secure-boot-fix-kuwait'}>{t('VALORANT diagnostics at our Hawalli lab','فحص مشاكل فالورانت بمختبر حولي')}</Link>
        <h2>{t('Official references','المراجع الرسمية')}</h2>
        <ul>
          <li><a href="https://support.riotgames.com/en-us/riot/performance/vanguard-error-codes">{t('Riot Games — Vanguard error codes','رايوت — رموز أخطاء فانغارد')}</a></li>
          <li><a href="https://support.microsoft.com/en-us/windows/security/devicesecurity/enable-tpm-2-0-on-your-pc">{t('Microsoft — TPM 2.0','مايكروسوفت — تفعيل وحدة الحماية')}</a></li>
          <li><a href="https://support.microsoft.com/en-gb/windows/security/secure-boot-enablement-guide">{t('Microsoft — Secure Boot','مايكروسوفت — الإقلاع الآمن')}</a></li>
          <li><a href="https://learn.microsoft.com/en-us/troubleshoot/windows-client/windows-security/suspend-bitlocker-protection-non-microsoft-updates">{t('Microsoft — BitLocker and firmware updates','مايكروسوفت — التشفير وتحديثات البيوس')}</a></li>
        </ul>
      </div>
    </article>
  </>;
}
