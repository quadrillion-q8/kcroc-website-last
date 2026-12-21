import { Link } from 'react-router-dom';
import { gamingRates } from '../data/gamingUpgrade';
import { localizedSitePath } from '../utils/locale';

type Props = { ar: boolean };
function UpgradeTable({ label, headings, rows }: { label: string; headings: string[]; rows: string[][] }) {
  return <div className="upgrade-scroll" role="region" tabIndex={0} aria-label={label}>
    <table><thead><tr>{headings.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{rows.map(([part, check, outcome]) => <tr key={part}>
        <th scope="row">{part}</th><td><bdi>{check}</bdi></td><td>{outcome}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}

export function UpgradePrices({ ar }: Props) {
  const t = (en: string, kw: string) => ar ? kw : en;
  const title = t('Gaming PC upgrade costs in Kuwait', 'أسعار تطوير بي سي القيمنق بالكويت');
  return <div className="kcroc-repair-container upgrade-copy">
    <h2 id="quote-heading">{title}</h2>
    <p>{t('Choose the work your desktop needs. These are separate service guides. We confirm parts, labour and timing in writing before you decide.', 'اختار الشغل اللي يحتاجه جهازك. كل سعر إرشادي لخدمة منفصلة. نأكد لك تكلفة القطع والشغل والمدة كتابة قبل ما تقرر.')}</p>
    <UpgradeTable label={title} headings={ar ? ['الخدمة','السعر الإرشادي','شنو يشمل؟'] : ['Work on your PC','Price guide','What the price covers']}
      rows={[...gamingRates.map(r => [t(r.en,r.ar), r.high ? r.low + '–' + r.high + t(' KWD',' د.ك') : t('Free','مجاني'), r.scope[ar ? 1 : 0]]),
      [t('GPU, CPU, AIO or PSU installation','تركيب كرت شاشة أو معالج أو مبرد مائي أو باور'), t('After inspection','بعد الفحص'),
        t('We check BIOS support, case dimensions, cooler mounting and available power. Bring your own parts or ask us to confirm availability before pickup.', 'نراجع دعم البيوس ومساحة الكيس وتثبيت المبرد وقدرة الباور. تقدر تجيب قطعك أو تسألنا عن توفرها قبل الاستلام.')]]} />
    <p>{t('We work on complete, existing gaming desktops only. We do not assemble new PCs from scratch or sell individual parts.', 'شغلنا على أجهزة القيمنق المكتبية الموجودة عندك. ما نركّب جهاز جديد من الصفر ولا نبيع قطع بالمفرق.')} <Link to={ar ? '/ar/pricing' : '/pricing'}>{t('Full Kuwait price guide','قائمة الأسعار بالكويت')}</Link></p>
  </div>;
}

export function GamingUpgradeGuide({ ar }: Props) {
  const t = (en: string, kw: string) => ar ? kw : en;
  const href = (path: string) => localizedSitePath(path,ar ? 'ar' : 'en');
  const title = t('Which upgrade will help your PC?', 'أي ترقية تفيد جهازك؟');
  const matrix = [
    [t('Graphics card','كرت الشاشة'),
      t('For an RTX 4080, 4090 or 5080, we check the exact model’s length, slot width, front radiator clearance and space for the power cable. We match PSU capacity, short peak loads and native cable support to the card, including ATX 3.0 or 3.1 where relevant.', 'لكروت RTX 4080 و4090 و5080 نراجع طول الموديل وسماكته والمساحة عند الرديتر الأمامي والكيبل. نطابق قدرة الباور وتحمل الارتفاع اللحظي ودعم الأسلاك الأصلية، بما فيها متطلبات ATX 3.0 أو 3.1 حسب الكرت.'),
      t('A card can fit the slot yet prevent the side panel closing. A faster card may also leave frame drops unchanged when the CPU is limiting the game.', 'ممكن يركب الكرت بالشق بس ما يتسكر الغطاء الجانبي. وإذا المعالج هو اللي يحد الأداء ممكن يظل التقطيع حتى مع كرت أسرع.')],
    [t('Processor and board','المعالج والمذربورد'),
      t('We match board revision, chipset, power delivery, cooling and the minimum BIOS version. Moving from AM4 to AM5 for a Ryzen 7 7800X3D or 9800X3D requires a compatible board and DDR5. Intel LGA1700 and LGA1851 use different sockets.', 'نطابق إصدار المذربورد والشريحة ودائرة الطاقة والتبريد والحد الأدنى لإصدار البيوس. الانتقال من AM4 إلى AM5 لمعالج Ryzen 7 7800X3D أو 9800X3D يحتاج بورد متوافق ورام DDR5. سوكت Intel LGA1700 يختلف عن LGA1851.'),
      t('If a firmware update is required, we plan it before the swap while the current CPU still starts the system.', 'إذا الترقية تحتاج تحديث بيوس نرتبه قبل تبديل المعالج دام القديم يشغّل الجهاز.')],
    [t('DDR4 or DDR5 RAM','رام DDR4 أو DDR5'),
      t('We check the board manual, tested memory list and matched kit. Many boards use A2 and B2 for two modules. We check memory training and stability at default settings before testing a supported XMP or EXPO profile.', 'نراجع دليل البورد وقائمة الرامات المجربة وتطابق الطقم. وايد بوردات تستخدم A2 وB2 لقطعتين. نجرب تهيئة الرام وثباتها على الوضع الأساسي قبل تفعيل ملف XMP أو EXPO مدعوم.'),
      t('Two kits with the same label can behave differently together. A rated speed such as DDR5-6000 is a test target, never a guarantee.', 'حتى لو اسم الطقمين واحد ممكن يختلف ثباتهم مع بعض. سرعة مثل DDR5-6000 نجربها حسب الدعم وما نضمنها لكل جهاز.')],
    [t('M.2 NVMe SSD','تخزين M.2 NVMe'),
      t('We check drive length, SATA versus NVMe support, PCIe Gen3, Gen4 or Gen5 lanes, heatsink contact and which existing ports share bandwidth.', 'نتأكد من طول القرص ودعم SATA أو NVMe ومسارات PCIe Gen3 أو Gen4 أو Gen5 وتلامس المشتت والمنافذ اللي تشترك بالمسارات.'),
      t('A second M.2 drive can disable a SATA port on some boards. We verify that your original drive still appears and Windows boots from the intended disk.', 'بعض البوردات تعطل منفذ SATA إذا ركّبت قرص M.2 ثاني. نتأكد إن القرص القديم ظاهر وإن ويندوز يقلع من القرص المطلوب.')],
    [t('Air cooler or AIO','تبريد هوائي أو مائي AIO'),
      t('We measure tower height or 240 mm and 360 mm radiator clearance with fans fitted. We check pump position, fan headers, filter access and the air path from intake to exhaust.', 'نقيس ارتفاع المشتت أو مساحة رديتر 240 أو 360 ملم مع المراوح. نراجع موقع المضخة وتوصيلات المراوح وسهولة تنظيف الفلاتر ومسار دخول وخروج الهوا.'),
      t('A top radiator may overlap tall RAM. Front mounting may reduce card space. We check both before booking a cooler installation.', 'الرديتر العلوي ممكن يصطدم بالرام المرتفع والأمامي ممكن يضيّق مساحة الكرت. نتأكد من الاثنين قبل حجز التركيب.')]
  ];
  return <section className="upgrade-guide" aria-labelledby="upgrade-fit">
    <div className="kcroc-repair-container upgrade-copy">
      <h2 id="upgrade-fit">{title}</h2>
      <p>{t('Start with one game, one resolution and a repeatable problem. Slow loading, low average FPS and a brief freeze during a busy scene can point to three different limits. If the game starts smoothly and slows down after ten minutes, we check temperatures and sustained clock speeds first.', 'خلنا نبدأ بلعبة وحدة ودقة محددة ومشكلة تتكرر. بطء التحميل وقلة الفريمات والتعليق لحظة وقت الزحمة ممكن يكون لكل واحد سبب مختلف. إذا اللعب بالبداية سلس وعقب عشر دقايق يبطّئ نراجع الحرارة وثبات التردد أول.')}</p>
      <UpgradeTable label={title} headings={ar ? ['القطعة','شنو نفحص قبل التركيب؟','ليش يهمك؟'] : ['Upgrade','What we verify in Hawalli','What could go wrong']} rows={matrix} />
      <div className="upgrade-notes">
        <div>
          <h3>{t('How we tune and retest your desktop','شلون نضبط الأداء ونعيد الاختبار؟')}</h3>
          <p>{t('We record a baseline before changing settings. For frame drops, that means comparing frame times alongside CPU and GPU load, memory use and clock speeds. We change one variable at a time and repeat the same workload so the result is useful.', 'نسجل الأداء قبل تغيير الإعدادات. إذا الفريمات تنزل نقارن وقت الإطارات مع ضغط المعالج وكرت الشاشة واستخدام الذاكرة والترددات. نغيّر عامل واحد كل مرة ونعيد نفس الاختبار عشان تكون المقارنة مفيدة.')}</p>
          <p>{t('We check whether a stable BIOS update is needed and whether the board, firmware, card and driver support Resizable BAR and Above 4G Decoding. After a graphics change we verify the driver installation. For a VALORANT launch error we check the exact code before touching TPM 2.0 or Secure Boot.', 'نشوف إذا تحتاج إصدار بيوس مستقر ونتأكد من دعم البورد والكرت والبرنامج الثابت والتعريف لخصائص Resizable BAR وAbove 4G Decoding. عقب تبديل الكرت نراجع التعريف. إذا فالورانت ما تفتح نحدد رمز الخطأ قبل تغيير إعدادات TPM 2.0 أو Secure Boot.')}</p>
          <p>{t('In Kuwait, dust on intake filters and a desk pushed against the exhaust can restrict airflow. We check heatsink contact, use suitable thermal material when needed and tune fan curves for steady cooling. After assembly we check temperatures, noise and stability under sustained load, then repeat a cold start.', 'بالكويت الغبار على فلتر السحب ولصق الكيس بالطوفة ممكن يضعفون التهوية. نراجع تلامس المشتت ونستخدم مادة حرارية مناسبة عند الحاجة ونضبط سرعة المراوح مع الحرارة. عقب التركيب نفحص الحرارة والصوت والثبات تحت ضغط مستمر ونجرب التشغيل من البارد.')}</p>
        </div>
        <aside>
          <h3>{t('Which towers can we upgrade?', 'شنو الأجهزة اللي نقدر نطوّرها؟')}</h3>
          <p>{t('Send the exact model of your Alienware, HP OMEN, Lenovo Legion, Acer Predator, ASUS ROG or MSI desktop. Factory cases may have special power connectors, fan controls or cooler mounts.', 'دز موديل جهازك من Alienware أو HP OMEN أو Lenovo Legion أو Acer Predator أو ASUS ROG أو MSI. بعض الأجهزة لها توصيلات باور أو تحكم مراوح أو قواعد تبريد خاصة.')}</p>
          <p>{t('For an existing tower with a Gigabyte AORUS or ASRock board, include the board revision. For Corsair, NZXT, Lian Li or Cooler Master cases, send the case model and a side photo so we can check clearance.', 'إذا عندك بورد Gigabyte AORUS أو ASRock دز رقم الإصدار. لكيس Corsair أو NZXT أو Lian Li أو Cooler Master دز الموديل وصورة جانبية عشان نراجع المساحة.')}</p>
          <h3>{t('Did it stop starting after a change?', 'الجهاز وقف يشتغل عقب التبديل؟')}</h3>
          <p><Link to={href('/gaming-pc-repair-kuwait')}>{t('Book gaming PC fault diagnosis','احجز فحص عطل البي سي')}</Link></p>
          <p><Link to="/guides/gaming-pc-not-turning-on-kuwait">{t('No power after an upgrade','الجهاز ما يشتغل بعد الترقية (بالإنجليزي)')}</Link> · <Link to="/guides/gaming-pc-black-screen-no-display-kuwait">{t('No signal','ما في صورة (بالإنجليزي)')}</Link></p>
        </aside>
      </div>
    </div>
  </section>;
}
