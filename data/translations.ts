export type Locale = "en" | "ja";

export const translations = {
  en: {
    description: "Portfolio of Doraking, a Quantum Developer.",
    hero: {
      name: "Doraking",
      role: "Quantum Developer",
      description: "I turn research and experimental ideas into software for learning, creating, and exploring.",
      ctaProjects: "Explore projects",
      githubProfile: "GitHub profile for @dorakingx",
      avatarAlt: "Doraking’s profile picture"
    },
    navigation: { about: "About", projects: "Projects", awards: "Awards", contact: "Contact", skip: "Skip to content" },
    projects: { title: "Selected Projects", description: "Experiments in quantum computing, AI, and creative software." },
    awards: {
      title: "Selected Awards",
      q11Emergency: {
        achievement: "1st Place at the IIIT Dharwad node in Qollab × IonQ Global Quantum Hackathon 2026",
        linkLabel: "View hackathon results"
      },
      qsimcity: {
        achievement: "Finalist in the WISER Education Challenge for the WISER Summer Program 2026 Industry Challenge",
        linkLabel: "View announcement"
      }
    },
    contact: {
      title: "Contact",
      body: "Get in touch about a project, research, or a collaboration.",
      name: "Name (optional)",
      email: "Your email",
      message: "Message",
      send: "Send message",
      sending: "Sending…",
      received: "Thank you. Your message has been received.",
      failed: "We couldn’t confirm your submission. Please try again or email us directly.",
      privacy: "Cloudflare delivers your message by email. This site keeps no copy.",
      privacyLink: "Cloudflare privacy policy",
      direct: "Email directly"
    }
  },
  ja: {
    description: "Quantum Developer、Dorakingのポートフォリオ。",
    hero: {
      name: "Doraking",
      role: "Quantum Developer",
      description: "研究と実験的なアイデアを、学び・創作・探索のためのソフトウェアにしています。",
      ctaProjects: "プロジェクトを見る",
      githubProfile: "GitHubプロフィール（@dorakingx）",
      avatarAlt: "Dorakingのプロフィール画像"
    },
    navigation: { about: "About", projects: "Projects", awards: "Awards", contact: "Contact", skip: "本文へ移動" },
    projects: { title: "Selected Projects", description: "量子コンピューティング、AI、創作をめぐるソフトウェア。" },
    awards: {
      title: "Selected Awards",
      q11Emergency: {
        achievement: "Qollab × IonQ Global Quantum Hackathon 2026のIIIT Dharwad会場で第1位を受賞",
        linkLabel: "ハッカソンの結果を見る"
      },
      qsimcity: {
        achievement: "WISER Summer Program 2026 Industry ChallengeのWISER Education Challengeでファイナリストに選出",
        linkLabel: "発表を見る"
      }
    },
    contact: {
      title: "お問い合わせ",
      body: "プロジェクトや研究、共同制作について、お気軽にご連絡ください。",
      name: "お名前（任意）",
      email: "返信先メールアドレス",
      message: "お問い合わせ内容",
      send: "送信する",
      sending: "送信中…",
      received: "お問い合わせを受け付けました。ありがとうございます。",
      failed: "送信を確認できませんでした。もう一度お試しいただくか、メールで直接ご連絡ください。",
      privacy: "お問い合わせはCloudflareを通じてメールで受け取ります。入力内容はこのサイトには保存しません。",
      privacyLink: "Cloudflareのプライバシーポリシー",
      direct: "メールでのお問い合わせ"
    }
  }
} as const;

export type Translations = (typeof translations)[Locale];
