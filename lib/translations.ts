export type Language = 'en' | 'pt';

export const translations = {
  en: {
    nav: {
      solutions: "Solutions",
      industries: "Industries",
      process: "Process",
      about: "About",
      cta: "Book Consultation"
    },
    hero: {
      badge: "Enterprise AI Solutions",
      title: "Turn Industrial Data Into Autonomous Intelligence.",
      sub: "Factor Lab AI builds custom, enterprise-grade AI solutions that optimize supply chains, predict maintenance, and automate complex industrial processes.",
      primaryCta: "Start Your Consultation",
      secondaryCta: "View Case Studies",
      trusted: "Trusted by industry leaders"
    },
    problem: {
      badge: "The Challenge",
      title: "Modern Industry is Drowning in Data, but Starving for Insight.",
      desc: "Legacy infrastructure and manual processes are no longer enough to compete. Companies that fail to integrate AI into their core operations risk falling behind in a rapidly automating world.",
      items: [
        { title: "Data Silos", desc: "Valuable operational data trapped in legacy systems with no cross-functional visibility." },
        { title: "Inefficient Maintenance", desc: "Reactive repairs costing millions in unplanned downtime and lost productivity." },
        { title: "Supply Chain Volatility", desc: "Inability to predict and react to global disruptions in real-time." }
      ]
    },
    solution: {
      badge: "The Solution",
      title: "The Bridge Between Raw Data and Intelligent Operations.",
      desc: "Factor Lab AI doesn't just provide software; we build custom neural architectures that integrate directly with your hardware, supply chain, and enterprise data to drive measurable ROI.",
      features: [
        { title: "Real-Time Processing", desc: "Analyze millions of data points per second at the edge, enabling instant decision-making." },
        { title: "Custom LLM Training", desc: "Proprietary models trained on your specific industrial documentation and operational history." },
        { title: "Hardware Agnostic", desc: "Seamlessly integrate with SCADA, ERP, and IoT sensors regardless of the manufacturer." }
      ]
    },
    capabilities: {
      badge: "Capabilities",
      title: "Core AI Solutions for the Modern Enterprise.",
      viewAll: "View All Solutions",
      learnMore: "Learn More",
      items: [
        {
          title: "Predictive Maintenance",
          desc: "Identify equipment failure before it happens. Reduce unplanned downtime by up to 45% through acoustic and vibration AI analysis."
        },
        {
          title: "Supply Chain Optimization",
          desc: "Dynamic routing and inventory forecasting that adapts to market shifts, reducing logistics costs and lead times."
        },
        {
          title: "Process Automation",
          desc: "End-to-end automation of complex workflows using computer vision and reinforcement learning models."
        },
        {
          title: "Custom LLMs & Analysis",
          desc: "Unlock the knowledge in your technical manuals and logs with private, secure Large Language Models tailored to your industry."
        }
      ]
    },
    process: {
      badge: "Our Process",
      title: "From Data to Deployment.",
      steps: [
        { title: "Discovery & Audit", desc: "We analyze your current data infrastructure and identify high-impact AI opportunities." },
        { title: "Model Development", desc: "Our engineers build and train custom models using your proprietary operational data." },
        { title: "Seamless Integration", desc: "We deploy the solution into your existing tech stack with zero operational friction." },
        { title: "Continuous Optimization", desc: "Ongoing monitoring and retraining to ensure the model evolves with your business." }
      ]
    },
    proof: {
      title: "Show, Don't Tell. Real Impact.",
      desc: "We don't measure success in lines of code. We measure it in machine uptime, supply chain efficiency, and bottom-line growth.",
      stats: [
        { value: "40%", label: "Reduction in Downtime" },
        { value: "22%", label: "Increase in Throughput" },
        { value: "15M+", label: "Annual Cost Savings" },
        { value: "99.9%", label: "Model Accuracy" }
      ]
    },
    contact: {
      title: "Ready to Automate?",
      sub: "Book a strategy session with our AI architects to discuss your specific operational challenges.",
      name: "Full Name",
      email: "Work Email",
      company: "Company Name",
      challenge: "Biggest Challenge",
      placeholderName: "John Doe",
      placeholderEmail: "john@company.com",
      placeholderCompany: "Acme Corp",
      placeholderChallenge: "Describe your operational bottleneck...",
      cta: "Request Demo",
      gdpr: "GDPR Compliant",
      secure: "Secure Data Handling",
      response: "24h Response Time"
    },
    footer: {
      desc: "Pioneering the next generation of industrial intelligence. Custom AI solutions for the world's most complex operations.",
      links: "Links",
      contact: "Contact",
      rights: "© 2026 Factor Lab AI. All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service"
    }
  },
  pt: {
    nav: {
      solutions: "Soluções",
      industries: "Indústrias",
      process: "Processo",
      about: "Sobre",
      cta: "Agendar Consultoria"
    },
    hero: {
      badge: "Soluções de IA Empresarial",
      title: "Transforme Dados Industriais em Inteligência Autônoma.",
      sub: "A Factor Lab AI constrói soluções de IA personalizadas de nível empresarial que otimizam cadeias de suprimentos, preveem manutenção e automatizam processos industriais complexos.",
      primaryCta: "Iniciar sua Consultoria",
      secondaryCta: "Ver Estudos de Caso",
      trusted: "Confiado por líderes da indústria"
    },
    problem: {
      badge: "O Desafio",
      title: "A Indústria Moderna está se Afogando em Dados, mas Faminta por Insights.",
      desc: "Infraestruturas legadas e processos manuais não são mais suficientes para competir. Empresas que falham em integrar IA em suas operações principais correm o risco de ficar para trás em um mundo em rápida automação.",
      items: [
        { title: "Silos de Dados", desc: "Dados operacionais valiosos presos em sistemas legados sem visibilidade multifuncional." },
        { title: "Manutenção Ineficiente", desc: "Reparos reativos custando milhões em tempo de inatividade não planejado e perda de produtividade." },
        { title: "Volatilidade da Cadeia de Suprimentos", desc: "Incapacidade de prever e reagir a interrupções globais em tempo real." }
      ]
    },
    solution: {
      badge: "A Solução",
      title: "A Ponte Entre Dados Brutos e Operações Inteligentes.",
      desc: "A Factor Lab AI não fornece apenas software; construímos arquiteturas neurais personalizadas que se integram diretamente ao seu hardware, cadeia de suprimentos e dados empresariais para gerar ROI mensurável.",
      features: [
        { title: "Processamento em Tempo Real", desc: "Analise milhões de pontos de dados por segundo na borda, permitindo a tomada de decisão instantânea." },
        { title: "Treinamento de LLM Personalizado", desc: "Modelos proprietários treinados em sua documentação industrial específica e histórico operacional." },
        { title: "Agnóstico de Hardware", desc: "Integre-se perfeitamente com SCADA, ERP e sensores IoT, independentemente do fabricante." }
      ]
    },
    capabilities: {
      badge: "Capacidades",
      title: "Soluções de IA Principais para a Empresa Moderna.",
      viewAll: "Ver Todas as Soluções",
      learnMore: "Saiba Mais",
      items: [
        {
          title: "Manutenção Preditiva",
          desc: "Identifique falhas de equipamentos antes que aconteçam. Reduza o tempo de inatividade não planejado em até 45% através da análise de IA acústica e de vibração."
        },
        {
          title: "Otimização da Cadeia de Suprimentos",
          desc: "Roteamento dinâmico e previsão de estoque que se adapta às mudanças do mercado, reduzindo custos logísticos e prazos de entrega."
        },
        {
          title: "Automação de Processos",
          desc: "Automação de ponta a ponta de fluxos de trabalho complexos usando visão computacional e modelos de aprendizado por reforço."
        },
        {
          title: "LLMs e Análise Personalizados",
          desc: "Desbloqueie o conhecimento em seus manuais técnicos e logs com Modelos de Linguagem Grandes privados e seguros, adaptados à sua indústria."
        }
      ]
    },
    process: {
      badge: "Nosso Processo",
      title: "Dos Dados à Implementação.",
      steps: [
        { title: "Descoberta e Auditoria", desc: "Analisamos sua infraestrutura de dados atual e identificamos oportunidades de IA de alto impacto." },
        { title: "Desenvolvimento do Modelo", desc: "Nossos engenheiros constroem e treinam modelos personalizados usando seus dados operacionais proprietários." },
        { title: "Integração Perfeita", desc: "Implementamos a solução em sua pilha de tecnologia existente com zero fricção operacional." },
        { title: "Otimização Contínua", desc: "Monitoramento e retreinamento contínuos para garantir que o modelo evolua com o seu negócio." }
      ]
    },
    proof: {
      title: "Mostre, não Fale. Impacto Real.",
      desc: "Não medimos o sucesso em linhas de código. Medimos no tempo de atividade da máquina, eficiência da cadeia de suprimentos e crescimento do lucro líquido.",
      stats: [
        { value: "40%", label: "Redução no Tempo de Inatividade" },
        { value: "22%", label: "Aumento no Rendimento" },
        { value: "15M+", label: "Economia Anual de Custos" },
        { value: "99.9%", label: "Precisão do Modelo" }
      ]
    },
    contact: {
      title: "Pronto para Automatizar?",
      sub: "Agende uma sessão de estratégia com nossos arquitetos de IA para discutir seus desafios operacionais específicos.",
      name: "Nome Completo",
      email: "E-mail de Trabalho",
      company: "Nome da Empresa",
      challenge: "Maior Desafio",
      placeholderName: "João Silva",
      placeholderEmail: "joao@empresa.com",
      placeholderCompany: "Acme Corp",
      placeholderChallenge: "Descreva seu gargalo operacional...",
      cta: "Solicitar Demonstração",
      gdpr: "Compatível com LGPD",
      secure: "Manuseio Seguro de Dados",
      response: "Tempo de Resposta de 24h"
    },
    footer: {
      desc: "Pioneirismo na próxima geração de inteligência industrial. Soluções de IA personalizadas para as operações mais complexas do mundo.",
      links: "Links",
      contact: "Contato",
      rights: "© 2026 Factor Lab AI. Todos os direitos reservados.",
      privacy: "Política de Privacidade",
      terms: "Termos de Serviço"
    }
  }
};
