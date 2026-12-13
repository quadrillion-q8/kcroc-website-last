import './ValorantWorkshopCase.css';

const photos = [
  {
    file: 'msi-secure-boot',
    width: 1000,
    height: 573,
    en: ['MSI BIOS with Secure Boot state set to Active', 'The MSI BIOS reported Secure Boot as Active.'],
    ar: ['شاشة بيوس MSI تعرض حالة Secure Boot على Active', 'بيوس MSI كان يعرض إن السكيور بوت شغّال.'],
  },
  {
    file: 'msi-intel-ptt',
    width: 1000,
    height: 651,
    en: ['MSI Trusted Computing screen showing TPM 2.0 Device Found and PTT selected', 'The BIOS detected TPM 2.0 with Intel PTT selected.'],
    ar: ['شاشة Trusted Computing تعرض اكتشاف TPM 2.0 واختيار PTT', 'البيوس تعرّف على TPM 2.0 مع اختيار Intel PTT.'],
  },
  {
    file: 'vanguard-security-checks',
    width: 800,
    height: 970,
    en: ['Riot Vanguard panel with green checks beside UEFI Secure Boot and TPM 2.0', 'Vanguard showed green checks for UEFI Secure Boot and TPM 2.0 on this PC.'],
    ar: ['لوحة Riot Vanguard تعرض علامات خضر عند UEFI Secure Boot وTPM 2.0', 'فانغارد عرض علامات خضر عند UEFI Secure Boot وTPM 2.0 على هالجهاز.'],
  },
  {
    file: 'basic-training-retest',
    width: 899,
    height: 899,
    en: ['VALORANT displaying the Basic Training screen on the workshop monitor', 'VALORANT reached the Basic Training screen during the launch retest.'],
    ar: ['شاشة المختبر تعرض التدريب الأساسي في فالورانت', 'بتجربة التشغيل، فالورانت وصلت لشاشة التدريب الأساسي.'],
  },
] as const;

export function ValorantWorkshopCase({ ar }: { ar: boolean }) {
  return (
    <section className="val-workshop-case" aria-labelledby="valorant-workshop-title">
      <div className="kcroc-repair-container">
        <h2 id="valorant-workshop-title">
          {ar ? 'من فحص البيوس لي تشغيل تدريب فالورانت' : 'From BIOS checks to VALORANT Basic Training'}
        </h2>
        <p className="val-workshop-intro">
          {ar
            ? 'هالصور كلها من نفس جهاز البي سي في مختبرنا بحولي. وثّقنا حالة السكيور بوت وTPM بالبيوس، وراجعنا اللي ظهر بفانغارد، وبعدها جرّبنا تشغيل اللعبة.'
            : 'These photos document one gaming PC at our Hawalli workshop. We checked Secure Boot and TPM in the BIOS, reviewed what Vanguard displayed, and then tested the game launch.'}
        </p>
        <div className="val-workshop-photos">
          {photos.map(({ file, width, height, en, ar: arabic }) => {
            const [alt, caption] = ar ? arabic : en;
            return (
              <figure key={file}>
                <img src={'/images/valorant/' + file + '.webp'} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
                <figcaption>{caption}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
