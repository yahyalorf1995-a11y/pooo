// أشجار القرار — أداة تفاعلية: سؤال ← فرعان ← نتيجة تنفيذية
export interface TreeNode {
  id: string
  question?: string
  yes?: string // معرف العقدة التالية عند "نعم"
  no?: string // معرف العقدة التالية عند "لا"
  result?: string // نتيجة نهائية
  resultLink?: { href: string; label: string }
}

export interface DecisionTree {
  id: string
  title: string
  description: string
  rootId: string
  nodes: TreeNode[]
}

export const decisionTrees: DecisionTree[] = [
  {
    id: 'low-energy-day',
    title: 'ماذا أفعل بيوم منخفض الطاقة؟',
    description: 'حدد خلال أسئلة قصيرة النسخة المناسبة من يومك.',
    rootId: 'q1',
    nodes: [
      {
        id: 'q1',
        question: 'هل نمت أقل من 5 ساعات الليلة الماضية؟',
        yes: 'q2',
        no: 'q3',
      },
      {
        id: 'q2',
        question: 'هل يمكنك أخذ غفوة 20 دقيقة الآن أو قريبًا؟',
        yes: 'r-nap',
        no: 'r-minimum',
      },
      {
        id: 'q3',
        question: 'هل الخمول نفسي (ضيق/هم) أكثر منه جسدي؟',
        yes: 'r-spirit',
        no: 'r-move',
      },
      {
        id: 'r-nap',
        result:
          'خذ غفوة 20 دقيقة الآن، ثم نفّذ نسخة الحد الأدنى من يومك: المهمة الأهم فقط.',
        resultLink: { href: '/toolbox/protocols/exhaustion/', label: 'بروتوكول الإرهاق' },
      },
      {
        id: 'r-minimum',
        result:
          'اعتمد رسميًا "يوم الحد الأدنى": صلواتك في وقتها + مهمة واحدة + نوم مبكر الليلة. لا تجلد نفسك على الباقي.',
        resultLink: { href: '/toolbox/protocols/exhaustion/', label: 'بروتوكول الإرهاق' },
      },
      {
        id: 'r-spirit',
        result:
          'ابدأ بوضوء وركعتين وذكر 10 دقائق، ثم أفرغ همّك كتابة في ورقة. غالبًا ستعود طاقتك جزئيًا بعدها.',
        resultLink: { href: '/toolbox/protocols/overwhelm/', label: 'بروتوكول التشتت' },
      },
      {
        id: 'r-move',
        result:
          'الجسد يحتاج حركة لا راحة: امشِ 15 دقيقة في هواء طلق ثم ابدأ أصغر مهمة لديك لمدة 10 دقائق.',
      },
    ],
  },
  {
    id: 'urge',
    title: 'داهمتني رغبة قوية (مسار التعافي)',
    description: 'قرارات اللحظة الحرجة عند اشتداد الرغبة في العادة القديمة.',
    rootId: 'q1',
    nodes: [
      {
        id: 'q1',
        question: 'هل أنت الآن في المكان/الجهاز الذي تحدث فيه العادة عادةً؟',
        yes: 'r-leave',
        no: 'q2',
      },
      {
        id: 'q2',
        question: 'هل أنت وحيد الآن؟',
        yes: 'q3',
        no: 'r-stay',
      },
      {
        id: 'q3',
        question: 'هل يمكنك الاتصال بشخص تثق به أو الخروج بين الناس؟',
        yes: 'r-connect',
        no: 'r-ride',
      },
      {
        id: 'r-leave',
        result:
          'غادر المكان فورًا — القرار الأول دائمًا تغيير البيئة، لا مقاومة الرغبة في عقر دارها. ثم توضأ وتحرك جسديًا.',
      },
      {
        id: 'r-stay',
        result:
          'ابقَ مع الناس ولا تنسحب. الرغبة موجة تنكسر خلال 15–20 دقيقة غالبًا. اشغل يديك وذهنك بأي نشاط مشترك.',
      },
      {
        id: 'r-connect',
        result: 'اتصل الآن أو اخرج فورًا. كسر العزلة يكسر نصف قوة الرغبة.',
      },
      {
        id: 'r-ride',
        result:
          'اركب الموجة: توضأ، صلِّ ركعتين، ثم مؤقت 20 دقيقة مع نشاط جسدي (تمارين/ترتيب/مشي داخلي). إن مرت 3 مواقف كهذا أسبوعيًا مع شعور بفقدان السيطرة، فتواصل مع مختص — هذا من الأمانة لا من الضعف.',
        resultLink: { href: '/toolbox/protocols/relapse/', label: 'بروتوكول الانتكاسة' },
      },
    ],
  },
  {
    id: 'commitment',
    title: 'هل أقبل هذا الالتزام الجديد؟',
    description: 'قبل أن تقول "نعم" لأي طلب أو مشروع جديد.',
    rootId: 'q1',
    nodes: [
      {
        id: 'q1',
        question: 'هل يخدم هذا الالتزام أحد محاورك السبعة بشكل مباشر؟',
        yes: 'q2',
        no: 'r-refuse',
      },
      {
        id: 'q2',
        question: 'هل لديك فعليًا وقت له دون سرقة من نومك أو أسرتك أو عبادتك؟',
        yes: 'q3',
        no: 'r-negotiate',
      },
      {
        id: 'q3',
        question: 'لو عُرض عليك اليوم من جديد، هل كنت ستتحمس له؟',
        yes: 'r-accept',
        no: 'r-refuse',
      },
      {
        id: 'r-accept',
        result: 'اقبل، وحدد فورًا: متى سيُنفذ في جدولك الأسبوعي؟ التزام بلا موعد وهمٌ.',
      },
      {
        id: 'r-negotiate',
        result:
          'لا تقبل كما هو. فاوض على نطاق أصغر أو موعد أبعد، أو اعرض بديلًا. "نعم" المرهقة أسوأ من "لا" الصريحة.',
      },
      {
        id: 'r-refuse',
        result:
          'اعتذر بوضوح ولطف اليوم — لا تؤجل الاعتذار. كل "نعم" زائفة دَين يُدفع من محاورك السبعة.',
      },
    ],
  },
]

export function getTree(id: string) {
  return decisionTrees.find((t) => t.id === id)
}
