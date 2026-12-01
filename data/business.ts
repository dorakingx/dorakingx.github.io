import type { Locale } from "@/data/translations";

// Public business details for Doraking (sole proprietorship).
// Only business contact points belong here: never a personal name, home address,
// private phone number or private email address.
export const businessEmail = "support@doraking.xyz";

// Date the business page and privacy policy take effect. Update on publication.
export const policyEffectiveDate = { en: "January 1, 2027", ja: "2027年1月1日" } as const;

type BusinessRow = { label: string; value: string; href?: string };

type BusinessCopy = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string;
  rows: BusinessRow[];
  servicesTitle: string;
  services: { name: string; href: string; description: string }[];
  note: string;
};

export const businessCopy: Record<Locale, BusinessCopy> = {
  ja: {
    metaTitle: "事業者情報 — Doraking",
    metaDescription: "Doraking（個人事業）の事業者情報と提供サービス。",
    title: "事業者情報",
    intro: "Doraking は、ソフトウェアと Web サービス、モバイルアプリを開発・運営する個人事業です。",
    rows: [
      { label: "屋号", value: "Doraking（ドラキング）" },
      { label: "事業形態", value: "個人事業" },
      {
        label: "事業内容",
        value: "ソフトウェア、Webサービス及びモバイルアプリケーションの企画・開発・運営"
      },
      {
        label: "所在地",
        value: "〒150-0043 東京都渋谷区道玄坂1丁目10番8号 渋谷道玄坂東急ビル2F−C"
      },
      { label: "お問い合わせ", value: businessEmail, href: `mailto:${businessEmail}` },
      {
        label: "代表者・電話番号",
        value: "ご請求があった場合には、遅滞なく電子メールでお知らせします。上記のお問い合わせ先までご連絡ください。"
      }
    ],
    servicesTitle: "提供サービス",
    services: [
      {
        name: "Meeplia",
        href: "https://meeplia.app",
        description:
          "リバーシ・将棋・チェスなどの二人用ボードゲームを、コンピューターや友人と遊べるサービスです。Web 版を公開中で、iOS / Android アプリを準備しています。"
      }
    ],
    note: "所在地では郵便物の受け取りのみを行っており、来訪には対応していません。お問い合わせは電子メールでお願いします。"
  },
  en: {
    metaTitle: "Business information — Doraking",
    metaDescription: "Business information and services of Doraking, a sole proprietorship in Japan.",
    title: "Business information",
    intro: "Doraking is a sole proprietorship in Japan that develops and operates software, web services and mobile apps.",
    rows: [
      { label: "Trade name", value: "Doraking" },
      { label: "Business form", value: "Sole proprietorship (Japan)" },
      {
        label: "Business",
        value: "Planning, development and operation of software, web services and mobile applications"
      },
      {
        label: "Address",
        value: "Shibuya Dogenzaka Tokyu Building 2F-C, 1-10-8 Dogenzaka, Shibuya-ku, Tokyo 150-0043, Japan"
      },
      { label: "Contact", value: businessEmail, href: `mailto:${businessEmail}` },
      {
        label: "Owner name and phone",
        value: "Provided by email without delay on request. Please write to the contact address above."
      }
    ],
    servicesTitle: "Services",
    services: [
      {
        name: "Meeplia",
        href: "https://meeplia.app",
        description:
          "Classic two-player board games such as Reversi, Shogi and Chess, played against the computer or with friends. The web version is live; iOS and Android apps are in preparation."
      }
    ],
    note: "The address receives mail only and does not accept visitors. Please contact us by email."
  }
};

type PolicySection = { heading: string; body: string[] };

type PrivacyCopy = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string;
  sections: PolicySection[];
  effective: string;
};

export const privacyCopy: Record<Locale, PrivacyCopy> = {
  ja: {
    metaTitle: "プライバシーポリシー — Doraking",
    metaDescription: "doraking.xyz と Doraking へのお問い合わせにおける個人情報の取り扱い。",
    title: "プライバシーポリシー",
    intro:
      "Doraking（以下「当事業者」）は、このウェブサイト（doraking.xyz）と当事業者へのお問い合わせにおける個人情報を、以下のとおり取り扱います。",
    sections: [
      {
        heading: "1. このウェブサイトで取得する情報",
        body: [
          "このウェブサイトは、Cookie、アクセス解析、広告を使用していません。",
          "表示言語の設定は、お使いのブラウザ内（localStorage）にのみ保存し、当事業者には送信されません。",
          "このウェブサイトは GitHub Pages（GitHub, Inc.）で配信しています。GitHub はセキュリティ確保のため、閲覧者の IP アドレスなどを記録することがあります。詳しくは GitHub のプライバシーステートメントをご覧ください。"
        ]
      },
      {
        heading: "2. お問い合わせで取得する情報と利用目的",
        body: [
          "電子メールでお問い合わせいただいた場合、メールアドレス、お名前（記載があれば）、お問い合わせ内容を取得し、回答と必要な連絡のためにのみ利用します。",
          "お問い合わせのメールは、Cloudflare, Inc. のメール転送サービスを経由して、当事業者が利用する Google LLC のメールサービスで受信・保管します。"
        ]
      },
      {
        heading: "3. 第三者への提供",
        body: ["法令に基づく場合を除き、ご本人の同意なく個人情報を第三者に提供しません。"]
      },
      {
        heading: "4. 保管と安全管理",
        body: [
          "お問い合わせの記録は、対応に必要な期間保管します。不正アクセスや漏えいを防ぐため、取り扱う者を当事業者に限るなど、必要な安全管理措置を講じます。"
        ]
      },
      {
        heading: "5. 各サービスの個人情報の取り扱い",
        body: [
          "当事業者が提供する各サービスの個人情報の取り扱いは、各サービスのプライバシーポリシーに定めます。Meeplia: https://meeplia.app/privacy"
        ]
      },
      {
        heading: "6. 開示等のご請求とお問い合わせ",
        body: [
          "保有個人データの開示、訂正、利用停止等のご請求、個人情報の取り扱いに関するご質問は、support@doraking.xyz までご連絡ください。ご本人であることを確認したうえで、遅滞なく対応します。",
          "当事業者の所在地は事業者情報ページに記載しています。代表者の氏名は、ご請求があった場合に遅滞なくお知らせします。"
        ]
      },
      {
        heading: "7. 改定",
        body: ["このポリシーを改定する場合は、このページで改定内容と改定日をお知らせします。"]
      }
    ],
    effective: `制定日：${policyEffectiveDate.ja}`
  },
  en: {
    metaTitle: "Privacy policy — Doraking",
    metaDescription: "How Doraking handles personal information on doraking.xyz and in email enquiries.",
    title: "Privacy policy",
    intro:
      "Doraking (“we”) handles personal information on this website (doraking.xyz) and in enquiries sent to us as described below.",
    sections: [
      {
        heading: "1. Information collected on this website",
        body: [
          "This website does not use cookies, analytics or advertising.",
          "Your language preference is stored only in your browser (localStorage) and is never sent to us.",
          "This website is served by GitHub Pages (GitHub, Inc.). GitHub may log visitors’ IP addresses for security purposes; see GitHub’s Privacy Statement for details."
        ]
      },
      {
        heading: "2. Email enquiries",
        body: [
          "When you email us, we receive your email address, your name if you include it, and your message, and use them only to reply and to follow up on your enquiry.",
          "Enquiry emails pass through Cloudflare, Inc.’s email routing service and are received and stored in the Google LLC email service we use."
        ]
      },
      {
        heading: "3. Sharing",
        body: ["We do not share personal information with third parties without your consent, except where required by law."]
      },
      {
        heading: "4. Retention and security",
        body: [
          "We keep enquiry records for as long as needed to handle them, limit access to Doraking, and take reasonable measures to prevent unauthorised access and leaks."
        ]
      },
      {
        heading: "5. Our services",
        body: [
          "Each service we provide has its own privacy policy. Meeplia: https://meeplia.app/privacy"
        ]
      },
      {
        heading: "6. Requests and contact",
        body: [
          "To request access to, correction of or deletion of your personal data, or to ask about this policy, email support@doraking.xyz. We will verify your identity and respond without delay.",
          "Our business address is on the business information page. The owner’s name is provided without delay on request."
        ]
      },
      {
        heading: "7. Changes",
        body: ["If we change this policy, we will post the change and its date on this page."]
      }
    ],
    effective: `Effective: ${policyEffectiveDate.en}`
  }
};

export const footerCopy: Record<Locale, { business: string; privacy: string; tagline: string }> = {
  ja: { business: "事業者情報", privacy: "プライバシーポリシー", tagline: "Doraking — ソフトウェア開発（個人事業）" },
  en: { business: "Business information", privacy: "Privacy policy", tagline: "Doraking — software development (sole proprietorship)" }
};
