(function () {
  "use strict";

  const translations = {
    en: {
      skip:"Skip to content",utility:"Community-led action. Practical skills. Lasting opportunity.",utilityLink:"Connect with FEHB",tagline:"Building skills. Creating opportunities.",menu:"Menu",navAbout:"About Us",navWork:"Our work",navApproach:"Our approach",navContact:"Contact",navCta:"Get involved",languageLabel:"Choose language",saoTomeSlide:"São Tomé and Príncipe",saoTomeSlideDescription:"Celebrating the natural beauty and landscapes of our home.",
      eyebrow:"Rooted in São Tomé and Príncipe",heroTitleFinal:"Empowering People. Transforming Communities.",heroLeadFinal:"Creating sustainable opportunities through education, agriculture, fashion, technology and humanitarian action.",heroPrimaryFinal:"Explore Our Work",heroAboutFinal:"About Us",navNewsEvents:"News & Events",newsKicker:"NEWS & EVENTS",newsTitle:"Updates from FEHB",newsLead:"Information about confirmed activities and public updates will be shared here as it becomes available. Contact our team for current enquiries.",newsNote:"For verified programme information, partnership enquiries or event details, please contact FEHB directly.",newsContact:"Contact FEHB ↗",navHome:"Home",navProgrammes:"Our Programmes",navImpact:"Projects & Impact",navGetInvolved:"Get Involved",heroTitle:'Skills that open doors.<br><span>Opportunity that lasts.</span>',heroLead:"We work alongside communities to expand access to education, practical skills, sustainable livelihoods, technology and compassionate support.",heroPrimary:"Explore our work",heroSecondary:"Discover FEHB",heroNote:"Local knowledge. Shared progress. Human dignity.",visualTitle:"A future built together",visualSub:"People at the heart of progress",heroBottom:"OUR COMMITMENT",heroBottomText:"Empower people. Strengthen communities. Create possibilities.",
      trust1:"Community-led development",trust2:"Practical learning and skills",trust3:"Dignity, inclusion and care",aboutKicker:"ABOUT FEHB",aboutTitle:"A stronger community begins with an opportunity.",aboutLead:"FEHB Organization is a community-focused organization working to help children, young people and families build the knowledge, confidence and practical abilities to shape a better future.",aboutText:"We listen to local priorities and bring people together around useful learning, skills development and community initiatives. Our work is grounded in respect, participation and the belief that lasting progress is built with communities—not simply delivered to them.",aboutLink:"How we work",quote:"When people have the tools, knowledge and support to thrive, the whole community moves forward.",quoteLabel:"THE FEHB COMMITMENT",historyTitle:"Our history",historyText:"FEHB Organization was founded in 2025 in São Tomé and Príncipe to respond to social and economic challenges through practical, inclusive and sustainable initiatives. The organization brings together education, creativity, technology, sustainable agriculture and humanitarian solidarity to help individuals and communities build a better future.",
      workKicker:"OUR AREAS OF WORK",workTitle:"Five pillars. One shared purpose.",workLead:"Our programmes connect learning, wellbeing and practical opportunity to respond to the needs communities identify.",p1Title:"Fashion & creative industries",p1Text:"Fashion design, tailoring, textile and garment production, creative enterprise and the promotion of local fabrics and cultural heritage.",p1Tag:"Creativity · Craft · Enterprise",p2Title:"Farming & agriculture",p2Text:"Sustainable agricultural learning and community initiatives that support livelihoods and food security.",p2Tag:"Food · Livelihoods · Resilience",p3Title:"Education",p3Text:"Learning opportunities, literacy, mentoring and vocational pathways for children and young people.",p3Tag:"Learning · Growth · Potential",p4Title:"Technology",p4Text:"Digital awareness and practical technology skills that help people participate in a connected world.",p4Tag:"Digital skills · Access · Innovation",p5Title:"Humanitarian action",p5Text:"People-centred support that responds to community needs with compassion, respect and care.",p5Tag:"Dignity · Support · Solidarity",
      approachKicker:"HOW WE WORK",approachTitle:"Progress is strongest when everyone has a voice.",approachLead:"We aim to make every programme practical, respectful and shaped by the people it serves.",approachCta:"Work with us",step1Title:"Listen first",step1Text:"Understand local priorities, barriers and strengths before shaping an initiative.",step2Title:"Build together",step2Text:"Work with participants, local partners and community leaders to create relevant activities.",step3Title:"Learn and improve",step3Text:"Review progress, listen to feedback and strengthen programmes over time.",
      ctaKicker:"BE PART OF THE JOURNEY",ctaTitle:"Your support can help create a new possibility.",ctaText:"Connect with FEHB to explore partnership, volunteering and ways to support community-led initiatives.",ctaButton:"Start a conversation",contactKicker:"LET'S CONNECT",contactTitle:"Good things begin with a conversation.",contactLead:"Interested in our work, exploring a partnership or looking to volunteer? Send us a message.",emailLabel:"EMAIL",whatsappLabel:"Message our team",locationLabel:"OUR LOCATION",formSub:"Complete the fields and send your enquiry directly to FEHB.",sendButton:"Send enquiry ↗",formPrivacy:"Your enquiry will be sent to the FEHB contact team. Please do not include sensitive personal information.",formSending:"Sending your enquiry…",formSuccess:"Thank you. Your enquiry has been sent to FEHB.",formSendError:"We could not send your enquiry right now. Please email info@fehborganization.org directly.",formTitle:"Send an enquiry",formSub:"Complete the fields and your email app will open with your message.",nameLabel:"Full name",formEmail:"Email address",subjectLabel:"Subject",messageLabel:"Your message",namePlaceholder:"Your name",subjectPlaceholder:"How would you like to work with us?",messagePlaceholder:"Tell us a little about your enquiry...",sendButton:"Prepare email",formPrivacy:"This static form prepares an email on your device; it does not store submissions on this website.",footerText:"Working alongside communities to build skills, expand opportunity and support human dignity.",footerExplore:"EXPLORE",footerConnect:"CONNECT",footerLocation:"Community-rooted. Future-focused.",rights:"All rights reserved.",backTop:"Back to top ↑",formError:"Please complete your name, a valid email address and your message.",formOpening:"Opening your email application…"
    },
    fr: {
      skip:"Aller au contenu",utility:"Action communautaire. Compétences pratiques. Opportunités durables.",utilityLink:"Contacter FEHB",tagline:"Développer les compétences. Créer des opportunités.",menu:"Menu",navAbout:"À propos",navWork:"Nos actions",navApproach:"Notre approche",navContact:"Contact",navCta:"Participer",languageLabel:"Choisir la langue",saoTomeSlide:"São Tomé-et-Príncipe",saoTomeSlideDescription:"Célébrer la beauté naturelle et les paysages de notre pays.",
      eyebrow:"Ancrée à São Tomé-et-Príncipe",heroTitleFinal:"Autonomiser les personnes. Transformer les communautés.",heroLeadFinal:"Créer des opportunités durables grâce à l’éducation, l’agriculture, la mode, la technologie et l’action humanitaire.",heroPrimaryFinal:"Découvrir nos programmes",heroAboutFinal:"À propos",navHome:"Accueil",navProgrammes:"Nos programmes",navImpact:"Projets et impact",navGetInvolved:"S’engager",heroTitle:'Des compétences qui ouvrent des portes.<br><span>Des opportunités durables.</span>',heroLead:"Nous travaillons aux côtés des communautés pour élargir l’accès à l’éducation, aux compétences pratiques, aux moyens de subsistance durables, à la technologie et au soutien humanitaire.",heroPrimary:"Découvrir nos actions",heroSecondary:"Découvrir FEHB",heroNote:"Savoir local. Progrès partagé. Dignité humaine.",visualTitle:"Un avenir construit ensemble",visualSub:"Les personnes au cœur du progrès",heroBottom:"NOTRE ENGAGEMENT",heroBottomText:"Autonomiser les personnes. Renforcer les communautés. Créer des possibilités.",
      trust1:"Développement communautaire",trust2:"Apprentissage et compétences pratiques",trust3:"Dignité, inclusion et solidarité",aboutKicker:"À PROPOS DE FEHB",aboutTitle:"Une communauté plus forte commence par une opportunité.",aboutLead:"FEHB Organization est une organisation axée sur les communautés qui aide les enfants, les jeunes et les familles à développer les connaissances, la confiance et les compétences pratiques nécessaires pour construire un avenir meilleur.",aboutText:"Nous écoutons les priorités locales et réunissons les personnes autour de l’apprentissage, du développement des compétences et des initiatives communautaires. Notre travail repose sur le respect, la participation et la conviction que le progrès durable se construit avec les communautés.",aboutLink:"Notre méthode",quote:"Lorsque les personnes disposent des outils, des connaissances et du soutien nécessaires pour s’épanouir, toute la communauté avance.",quoteLabel:"L’ENGAGEMENT DE FEHB",historyTitle:"Notre histoire",historyText:"FEHB Organization a été fondée en 2025 à São Tomé-et-Príncipe pour répondre aux défis sociaux et économiques par des initiatives pratiques, inclusives et durables. L’organisation rassemble l’éducation, la créativité, la technologie, l’agriculture durable et la solidarité humanitaire afin d’aider les personnes et les communautés à construire un avenir meilleur.",
      workKicker:"NOS DOMAINES D’ACTION",workTitle:"Cinq piliers. Un objectif commun.",workLead:"Nos programmes relient apprentissage, bien-être et possibilités pratiques pour répondre aux besoins identifiés par les communautés.",p1Title:"Mode et industries créatives",p1Text:"Design de mode, couture, production textile et vestimentaire, entrepreneuriat créatif et valorisation des tissus locaux et du patrimoine culturel.",p1Tag:"Créativité · Artisanat · Entreprise",p2Title:"Agriculture",p2Text:"Apprentissage agricole durable et initiatives communautaires favorisant les moyens de subsistance et la sécurité alimentaire.",p2Tag:"Alimentation · Revenus · Résilience",p3Title:"Éducation",p3Text:"Possibilités d’apprentissage, alphabétisation, mentorat et parcours professionnels pour les enfants et les jeunes.",p3Tag:"Apprentissage · Croissance · Potentiel",p4Title:"Technologie",p4Text:"Sensibilisation numérique et compétences technologiques pratiques pour participer au monde connecté.",p4Tag:"Compétences numériques · Accès · Innovation",p5Title:"Action humanitaire",p5Text:"Un soutien centré sur les personnes, répondant aux besoins des communautés avec compassion, respect et attention.",p5Tag:"Dignité · Soutien · Solidarité",
      approachKicker:"NOTRE MÉTHODE",approachTitle:"Le progrès est plus fort lorsque chacun peut s’exprimer.",approachLead:"Nous voulons que chaque programme soit pratique, respectueux et façonné par les personnes qu’il accompagne.",approachCta:"Collaborer avec nous",step1Title:"Écouter d’abord",step1Text:"Comprendre les priorités, les obstacles et les forces locales avant de concevoir une initiative.",step2Title:"Construire ensemble",step2Text:"Travailler avec les participants, les partenaires locaux et les responsables communautaires.",step3Title:"Apprendre et améliorer",step3Text:"Évaluer les progrès, écouter les retours et renforcer les programmes au fil du temps.",
      ctaKicker:"FAITES PARTIE DU PARCOURS",ctaTitle:"Votre soutien peut faire naître une nouvelle possibilité.",ctaText:"Contactez FEHB pour explorer les partenariats, le bénévolat et les moyens de soutenir les initiatives communautaires.",ctaButton:"Engager la conversation",contactKicker:"RESTONS EN CONTACT",contactTitle:"Les bonnes choses commencent par une conversation.",contactLead:"Notre travail vous intéresse ? Vous souhaitez établir un partenariat ou faire du bénévolat ? Écrivez-nous.",emailLabel:"E-MAIL",whatsappLabel:"Écrire à notre équipe",locationLabel:"NOTRE LOCALISATION",formSub:"Remplissez les champs et envoyez votre demande directement à FEHB.",sendButton:"Envoyer la demande ↗",formPrivacy:"Votre demande sera envoyée à l’équipe de contact de FEHB. Veuillez ne pas inclure de données personnelles sensibles.",formSending:"Envoi de votre demande…",formSuccess:"Merci. Votre demande a été envoyée à FEHB.",formSendError:"Votre demande n’a pas pu être envoyée. Veuillez écrire directement à info@fehborganization.org.",formTitle:"Envoyer une demande",formSub:"Remplissez les champs ; votre application de messagerie préparera votre message.",nameLabel:"Nom complet",formEmail:"Adresse e-mail",subjectLabel:"Objet",messageLabel:"Votre message",namePlaceholder:"Votre nom",subjectPlaceholder:"Comment souhaitez-vous collaborer ?",messagePlaceholder:"Présentez-nous votre demande...",sendButton:"Préparer l’e-mail",formPrivacy:"Ce formulaire statique prépare un e-mail sur votre appareil ; il ne stocke pas les messages sur ce site.",footerText:"Aux côtés des communautés pour développer les compétences, élargir les opportunités et soutenir la dignité humaine.",footerExplore:"EXPLORER",footerConnect:"CONTACT",footerLocation:"Ancrée dans la communauté. Tournée vers l’avenir.",rights:"Tous droits réservés.",backTop:"Retour en haut ↑",formError:"Veuillez indiquer votre nom, une adresse e-mail valide et votre message.",formOpening:"Ouverture de votre application de messagerie…"
    },
    fr: {
      skip:"Aller au contenu",utility:"Action communautaire. Compétences pratiques. Opportunités durables.",utilityLink:"Contacter FEHB",tagline:"Développer les compétences. Créer des opportunités.",menu:"Menu",navAbout:"À propos",navWork:"Nos actions",navApproach:"Notre approche",navContact:"Contact",navCta:"Participer",languageLabel:"Choisir la langue",saoTomeSlide:"São Tomé-et-Príncipe",saoTomeSlideDescription:"Célébrer la beauté naturelle et les paysages de notre pays.",
      eyebrow:"Ancrée à São Tomé-et-Príncipe",heroTitleFinal:"Autonomiser les personnes. Transformer les communautés.",heroLeadFinal:"Créer des opportunités durables grâce à l’éducation, l’agriculture, la mode, la technologie et l’action humanitaire.",heroPrimaryFinal:"Découvrir nos programmes",heroAboutFinal:"À propos",navNewsEvents:"Actualités et événements",newsKicker:"ACTUALITÉS ET ÉVÉNEMENTS",newsTitle:"Les nouvelles de FEHB",newsLead:"Les informations sur les activités confirmées et les actualités publiques seront publiées ici lorsqu’elles seront disponibles. Contactez notre équipe pour toute demande actuelle.",newsNote:"Pour des informations vérifiées sur les programmes, les partenariats ou les événements, veuillez contacter directement FEHB.",newsContact:"Contacter FEHB ↗",navHome:"Accueil",navProgrammes:"Nos programmes",navImpact:"Projets et impact",navGetInvolved:"S’engager",heroTitle:'Des compétences qui ouvrent des portes.<br><span>Des opportunités durables.</span>',heroLead:"Nous travaillons aux côtés des communautés pour élargir l’accès à l’éducation, aux compétences pratiques, aux moyens de subsistance durables, à la technologie et au soutien humanitaire.",heroPrimary:"Découvrir nos actions",heroSecondary:"Découvrir FEHB",heroNote:"Savoir local. Progrès partagé. Dignité humaine.",visualTitle:"Un avenir construit ensemble",visualSub:"Les personnes au cœur du progrès",heroBottom:"NOTRE ENGAGEMENT",heroBottomText:"Autonomiser les personnes. Renforcer les communautés. Créer des possibilités.",
      trust1:"Développement communautaire",trust2:"Apprentissage et compétences pratiques",trust3:"Dignité, inclusion et solidarité",aboutKicker:"À PROPOS DE FEHB",aboutTitle:"Une communauté plus forte commence par une opportunité.",aboutLead:"FEHB Organization est une organisation axée sur les communautés qui aide les enfants, les jeunes et les familles à développer les connaissances, la confiance et les compétences pratiques nécessaires pour construire un avenir meilleur.",aboutText:"Nous écoutons les priorités locales et réunissons les personnes autour de l’apprentissage, du développement des compétences et des initiatives communautaires. Notre travail repose sur le respect, la participation et la conviction que le progrès durable se construit avec les communautés.",aboutLink:"Notre méthode",quote:"Lorsque les personnes disposent des outils, des connaissances et du soutien nécessaires pour s’épanouir, toute la communauté avance.",quoteLabel:"L’ENGAGEMENT DE FEHB",historyTitle:"Notre histoire",historyText:"FEHB Organization a été fondée en 2025 à São Tomé-et-Príncipe pour répondre aux défis sociaux et économiques par des initiatives pratiques, inclusives et durables. L’organisation rassemble l’éducation, la créativité, la technologie, l’agriculture durable et la solidarité humanitaire afin d’aider les personnes et les communautés à construire un avenir meilleur.",
      workKicker:"NOS DOMAINES D’ACTION",workTitle:"Cinq piliers. Un objectif commun.",workLead:"Nos programmes relient apprentissage, bien-être et possibilités pratiques pour répondre aux besoins identifiés par les communautés.",p1Title:"Mode et industries créatives",p1Text:"Design de mode, couture, production textile et vestimentaire, entrepreneuriat créatif et valorisation des tissus locaux et du patrimoine culturel.",p1Tag:"Créativité · Artisanat · Entreprise",p2Title:"Agriculture",p2Text:"Apprentissage agricole durable et initiatives communautaires favorisant les moyens de subsistance et la sécurité alimentaire.",p2Tag:"Alimentation · Revenus · Résilience",p3Title:"Éducation",p3Text:"Possibilités d’apprentissage, alphabétisation, mentorat et parcours professionnels pour les enfants et les jeunes.",p3Tag:"Apprentissage · Croissance · Potentiel",p4Title:"Technologie",p4Text:"Sensibilisation numérique et compétences technologiques pratiques pour participer au monde connecté.",p4Tag:"Compétences numériques · Accès · Innovation",p5Title:"Action humanitaire",p5Text:"Un soutien centré sur les personnes, répondant aux besoins des communautés avec compassion, respect et attention.",p5Tag:"Dignité · Soutien · Solidarité",
      approachKicker:"NOTRE MÉTHODE",approachTitle:"Le progrès est plus fort lorsque chacun peut s’exprimer.",approachLead:"Nous voulons que chaque programme soit pratique, respectueux et façonné par les personnes qu’il accompagne.",approachCta:"Collaborer avec nous",step1Title:"Écouter d’abord",step1Text:"Comprendre les priorités, les obstacles et les forces locales avant de concevoir une initiative.",step2Title:"Construire ensemble",step2Text:"Travailler avec les participants, les partenaires locaux et les responsables communautaires.",step3Title:"Apprendre et améliorer",step3Text:"Évaluer les progrès, écouter les retours et renforcer les programmes au fil du temps.",
      ctaKicker:"FAITES PARTIE DU PARCOURS",ctaTitle:"Votre soutien peut faire naître une nouvelle possibilité.",ctaText:"Contactez FEHB pour explorer les partenariats, le bénévolat et les moyens de soutenir les initiatives communautaires.",ctaButton:"Engager la conversation",contactKicker:"RESTONS EN CONTACT",contactTitle:"Les bonnes choses commencent par une conversation.",contactLead:"Notre travail vous intéresse ? Vous souhaitez établir un partenariat ou faire du bénévolat ? Écrivez-nous.",emailLabel:"E-MAIL",whatsappLabel:"Écrire à notre équipe",locationLabel:"NOTRE LOCALISATION",formTitle:"Envoyer une demande",formSub:"Remplissez les champs ; votre application de messagerie préparera votre message.",nameLabel:"Nom complet",formEmail:"Adresse e-mail",subjectLabel:"Objet",messageLabel:"Votre message",namePlaceholder:"Votre nom",subjectPlaceholder:"Comment souhaitez-vous collaborer ?",messagePlaceholder:"Présentez-nous votre demande...",sendButton:"Préparer l’e-mail",formPrivacy:"Ce formulaire statique prépare un e-mail sur votre appareil ; il ne stocke pas les messages sur ce site.",footerText:"Aux côtés des communautés pour développer les compétences, élargir les opportunités et soutenir la dignité humaine.",footerExplore:"EXPLORER",footerConnect:"CONTACT",footerLocation:"Ancrée dans la communauté. Tournée vers l’avenir.",rights:"Tous droits réservés.",backTop:"Retour en haut ↑",formError:"Veuillez indiquer votre nom, une adresse e-mail valide et votre message.",formOpening:"Ouverture de votre application de messagerie…"
    },
    pt: {
      skip:"Saltar para o conteúdo",utility:"Ação comunitária. Competências práticas. Oportunidades duradouras.",utilityLink:"Contactar a FEHB",tagline:"Desenvolver competências. Criar oportunidades.",menu:"Menu",navAbout:"Sobre nós",navWork:"O nosso trabalho",navApproach:"A nossa abordagem",navContact:"Contacto",navCta:"Participe",languageLabel:"Escolher idioma",saoTomeSlide:"São Tomé e Príncipe",saoTomeSlideDescription:"Celebrar a beleza natural e as paisagens do nosso país.",
      eyebrow:"Enraizada em São Tomé e Príncipe",heroTitleFinal:"Capacitar pessoas. Transformar comunidades.",heroLeadFinal:"Criar oportunidades sustentáveis através da educação, agricultura, moda, tecnologia e ação humanitária.",heroPrimaryFinal:"Conheça os nossos programas",heroAboutFinal:"Sobre nós",navHome:"Início",navProgrammes:"Os nossos programas",navImpact:"Projetos e impacto",navGetInvolved:"Envolva-se",heroTitle:'Competências que abrem portas.<br><span>Oportunidades que permanecem.</span>',heroLead:"Trabalhamos lado a lado com as comunidades para ampliar o acesso à educação, competências práticas, meios de subsistência sustentáveis, tecnologia e apoio humanitário.",heroPrimary:"Conheça o nosso trabalho",heroSecondary:"Conheça a FEHB",heroNote:"Conhecimento local. Progresso partilhado. Dignidade humana.",visualTitle:"Um futuro construído em conjunto",visualSub:"As pessoas no centro do progresso",heroBottom:"O NOSSO COMPROMISSO",heroBottomText:"Capacitar pessoas. Fortalecer comunidades. Criar possibilidades.",
      trust1:"Desenvolvimento liderado pela comunidade",trust2:"Aprendizagem e competências práticas",trust3:"Dignidade, inclusão e cuidado",aboutKicker:"SOBRE A FEHB",aboutTitle:"Uma comunidade mais forte começa com uma oportunidade.",aboutLead:"A FEHB Organization é uma organização centrada na comunidade que procura ajudar crianças, jovens e famílias a desenvolver conhecimentos, confiança e capacidades práticas para construir um futuro melhor.",aboutText:"Ouvimos as prioridades locais e reunimos pessoas em torno da aprendizagem, do desenvolvimento de competências e de iniciativas comunitárias. O nosso trabalho baseia-se no respeito, na participação e na convicção de que o progresso duradouro se constrói com as comunidades.",aboutLink:"Como trabalhamos",quote:"Quando as pessoas têm ferramentas, conhecimento e apoio para prosperar, toda a comunidade avança.",quoteLabel:"O COMPROMISSO DA FEHB",historyTitle:"A nossa história",historyText:"A FEHB Organization foi fundada em 2025 em São Tomé e Príncipe para responder aos desafios sociais e económicos através de iniciativas práticas, inclusivas e sustentáveis. A organização reúne educação, criatividade, tecnologia, agricultura sustentável e solidariedade humanitária para ajudar pessoas e comunidades a construir um futuro melhor.",
      workKicker:"AS NOSSAS ÁREAS DE ATUAÇÃO",workTitle:"Cinco pilares. Um propósito comum.",workLead:"Os nossos programas ligam aprendizagem, bem-estar e oportunidades práticas para responder às necessidades identificadas pelas comunidades.",p1Title:"Moda e indústrias criativas",p1Text:"Design de moda, alfaiataria, produção têxtil e de vestuário, empreendedorismo criativo e valorização dos tecidos locais e do património cultural.",p1Tag:"Criatividade · Artesanato · Negócio",p2Title:"Agricultura",p2Text:"Aprendizagem agrícola sustentável e iniciativas comunitárias que apoiam os meios de subsistência e a segurança alimentar.",p2Tag:"Alimentação · Sustento · Resiliência",p3Title:"Educação",p3Text:"Oportunidades de aprendizagem, literacia, mentoria e percursos profissionais para crianças e jovens.",p3Tag:"Aprendizagem · Crescimento · Potencial",p4Title:"Tecnologia",p4Text:"Literacia digital e competências tecnológicas práticas para participar num mundo conectado.",p4Tag:"Competências digitais · Acesso · Inovação",p5Title:"Ação humanitária",p5Text:"Apoio centrado nas pessoas, que responde às necessidades comunitárias com compaixão, respeito e cuidado.",p5Tag:"Dignidade · Apoio · Solidariedade",
      approachKicker:"A NOSSA ABORDAGEM",approachTitle:"O progresso é mais forte quando todos têm voz.",approachLead:"Procuramos tornar cada programa prático, respeitoso e moldado pelas pessoas a quem se destina.",approachCta:"Trabalhe connosco",step1Title:"Ouvir primeiro",step1Text:"Compreender prioridades, obstáculos e pontos fortes locais antes de criar uma iniciativa.",step2Title:"Construir em conjunto",step2Text:"Trabalhar com participantes, parceiros locais e líderes comunitários para criar atividades relevantes.",step3Title:"Aprender e melhorar",step3Text:"Avaliar o progresso, ouvir opiniões e reforçar os programas ao longo do tempo.",
      ctaKicker:"FAÇA PARTE DESTA JORNADA",ctaTitle:"O seu apoio pode criar uma nova possibilidade.",ctaText:"Contacte a FEHB para explorar parcerias, voluntariado e formas de apoiar iniciativas lideradas pelas comunidades.",ctaButton:"Iniciar uma conversa",contactKicker:"VAMOS CONVERSAR",contactTitle:"As boas iniciativas começam com uma conversa.",contactLead:"Tem interesse no nosso trabalho, procura uma parceria ou deseja ser voluntário? Envie-nos uma mensagem.",emailLabel:"E-MAIL",whatsappLabel:"Enviar mensagem à equipa",locationLabel:"A NOSSA LOCALIZAÇÃO",formSub:"Preencha os campos e envie a sua mensagem diretamente à FEHB.",sendButton:"Enviar mensagem ↗",formPrivacy:"A sua mensagem será enviada à equipa de contacto da FEHB. Não inclua informações pessoais sensíveis.",formSending:"A enviar a sua mensagem…",formSuccess:"Obrigado. A sua mensagem foi enviada à FEHB.",formSendError:"Não foi possível enviar a sua mensagem agora. Envie um e-mail diretamente para info@fehborganization.org.",formTitle:"Enviar uma mensagem",formSub:"Preencha os campos e a sua aplicação de e-mail abrirá a mensagem.",nameLabel:"Nome completo",formEmail:"Endereço de e-mail",subjectLabel:"Assunto",messageLabel:"A sua mensagem",namePlaceholder:"O seu nome",subjectPlaceholder:"Como gostaria de colaborar?",messagePlaceholder:"Conte-nos um pouco sobre o seu pedido...",sendButton:"Preparar e-mail",formPrivacy:"Este formulário estático prepara um e-mail no seu dispositivo; não guarda mensagens neste website.",footerText:"Ao lado das comunidades para desenvolver competências, ampliar oportunidades e apoiar a dignidade humana.",footerExplore:"EXPLORAR",footerConnect:"CONTACTAR",footerLocation:"Enraizada na comunidade. Focada no futuro.",rights:"Todos os direitos reservados.",backTop:"Voltar ao topo ↑",formError:"Preencha o seu nome, um endereço de e-mail válido e a sua mensagem.",formOpening:"A abrir a sua aplicação de e-mail…"
    },
    es: {
      skip:"Saltar al contenido",utility:"Acción comunitaria. Habilidades prácticas. Oportunidades duraderas.",utilityLink:"Contactar con FEHB",tagline:"Desarrollar habilidades. Crear oportunidades.",menu:"Menú",navAbout:"Quiénes somos",navWork:"Nuestro trabajo",navApproach:"Nuestro enfoque",navContact:"Contacto",navCta:"Participa",languageLabel:"Elegir idioma",saoTomeSlide:"Santo Tomé y Príncipe",saoTomeSlideDescription:"Celebramos la belleza natural y los paisajes de nuestro país.",
      eyebrow:"Con raíces en Santo Tomé y Príncipe",heroTitle:'Habilidades que abren puertas.<br><span>Oportunidades que perduran.</span>',heroLead:"Trabajamos junto a las comunidades para ampliar el acceso a la educación, las habilidades prácticas, los medios de vida sostenibles, la tecnología y el apoyo humanitario.",heroPrimary:"Explora nuestro trabajo",heroSecondary:"Conoce FEHB",heroNote:"Conocimiento local. Progreso compartido. Dignidad humana.",visualTitle:"Un futuro construido juntos",visualSub:"Las personas en el centro del progreso",heroBottom:"NUESTRO COMPROMISO",heroBottomText:"Empoderar a las personas. Fortalecer comunidades. Crear posibilidades.",
      trust1:"Desarrollo impulsado por la comunidad",trust2:"Aprendizaje y habilidades prácticas",trust3:"Dignidad, inclusión y cuidado",aboutKicker:"SOBRE FEHB",aboutTitle:"Una comunidad más fuerte comienza con una oportunidad.",aboutLead:"FEHB Organization es una organización centrada en la comunidad que trabaja para ayudar a niños, jóvenes y familias a desarrollar conocimientos, confianza y capacidades prácticas para construir un futuro mejor.",aboutText:"Escuchamos las prioridades locales y reunimos a las personas en torno al aprendizaje útil, el desarrollo de habilidades y las iniciativas comunitarias. Nuestro trabajo se basa en el respeto, la participación y la convicción de que el progreso duradero se construye con las comunidades.",aboutLink:"Cómo trabajamos",quote:"Cuando las personas tienen las herramientas, el conocimiento y el apoyo para prosperar, toda la comunidad avanza.",quoteLabel:"EL COMPROMISO DE FEHB",historyTitle:"Nuestra historia",historyText:"FEHB Organization fue fundada en 2025 en Santo Tomé y Príncipe para responder a los desafíos sociales y económicos mediante iniciativas prácticas, inclusivas y sostenibles. La organización reúne educación, creatividad, tecnología, agricultura sostenible y solidaridad humanitaria para ayudar a las personas y comunidades a construir un futuro mejor.",
      workKicker:"NUESTRAS ÁREAS DE TRABAJO",workTitle:"Cinco pilares. Un propósito compartido.",workLead:"Nuestros programas conectan el aprendizaje, el bienestar y las oportunidades prácticas para responder a las necesidades identificadas por las comunidades.",p1Title:"Moda e industrias creativas",p1Text:"Diseño de moda, sastrería, producción textil y de prendas, emprendimiento creativo y promoción de tejidos locales y patrimonio cultural.",p1Tag:"Creatividad · Artesanía · Empresa",p2Title:"Agricultura",p2Text:"Aprendizaje agrícola sostenible e iniciativas comunitarias que apoyan los medios de vida y la seguridad alimentaria.",p2Tag:"Alimentos · Medios de vida · Resiliencia",p3Title:"Educación",p3Text:"Oportunidades de aprendizaje, alfabetización, mentoría y formación profesional para niños y jóvenes.",p3Tag:"Aprendizaje · Crecimiento · Potencial",p4Title:"Tecnología",p4Text:"Alfabetización digital y habilidades tecnológicas prácticas para participar en un mundo conectado.",p4Tag:"Habilidades digitales · Acceso · Innovación",p5Title:"Acción humanitaria",p5Text:"Apoyo centrado en las personas que responde a las necesidades comunitarias con compasión, respeto y cuidado.",p5Tag:"Dignidad · Apoyo · Solidaridad",
      approachKicker:"CÓMO TRABAJAMOS",approachTitle:"El progreso es más sólido cuando todos tienen voz.",approachLead:"Buscamos que cada programa sea práctico, respetuoso y esté diseñado con las personas a las que sirve.",approachCta:"Colabora con nosotros",step1Title:"Escuchar primero",step1Text:"Comprender las prioridades, barreras y fortalezas locales antes de diseñar una iniciativa.",step2Title:"Construir juntos",step2Text:"Trabajar con participantes, socios locales y líderes comunitarios para crear actividades relevantes.",step3Title:"Aprender y mejorar",step3Text:"Revisar los avances, escuchar comentarios y fortalecer los programas con el tiempo.",
      ctaKicker:"FORMA PARTE DEL CAMINO",ctaTitle:"Tu apoyo puede ayudar a crear nuevas posibilidades.",ctaText:"Contacta con FEHB para explorar alianzas, voluntariado y formas de apoyar iniciativas comunitarias.",ctaButton:"Iniciar una conversación",contactKicker:"HABLEMOS",contactTitle:"Las cosas buenas comienzan con una conversación.",contactLead:"¿Te interesa nuestro trabajo, quieres explorar una alianza o hacer voluntariado? Envíanos un mensaje.",emailLabel:"CORREO ELECTRÓNICO",whatsappLabel:"Escribe a nuestro equipo",locationLabel:"NUESTRA UBICACIÓN",formTitle:"Enviar una consulta",formSub:"Completa los campos y tu aplicación de correo abrirá el mensaje.",nameLabel:"Nombre completo",formEmail:"Correo electrónico",subjectLabel:"Asunto",messageLabel:"Tu mensaje",namePlaceholder:"Tu nombre",subjectPlaceholder:"¿Cómo te gustaría colaborar?",messagePlaceholder:"Cuéntanos un poco sobre tu consulta...",sendButton:"Preparar correo",formPrivacy:"Este formulario estático prepara un correo en tu dispositivo; no almacena mensajes en este sitio web.",footerText:"Trabajamos junto a las comunidades para desarrollar habilidades, ampliar oportunidades y apoyar la dignidad humana.",footerExplore:"EXPLORAR",footerConnect:"CONECTAR",footerLocation:"Con raíces comunitarias. Enfocada en el futuro.",rights:"Todos los derechos reservados.",backTop:"Volver arriba ↑",formError:"Introduce tu nombre, un correo electrónico válido y tu mensaje.",formOpening:"Abriendo tu aplicación de correo…"
    }
  };

  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");
  const languageSelect = document.getElementById("language-select");
  const form = document.getElementById("contact-form");
  const formNote = document.getElementById("form-note");

  const pillars = [
    {key:"saoTomeSlide",name:"São Tomé and Príncipe",src:"assets/images/fehb-sao-tome-landscape.webp",alt:"Lush green rainforest and a dramatic forest-covered volcanic rock formation in São Tomé and Príncipe",description:"Celebrating the natural beauty and landscapes of our home."},
    {key:"p1Title",name:"Fashion & Creative Industries",src:"assets/images/beauty_tailoring.jpg",alt:"Fashion design and tailoring skills training",description:"Supporting creativity, cultural heritage and sustainable creative enterprise."},
    {key:"p2Title",name:"Agriculture",src:"assets/images/agriculture_farmer.jpg",alt:"Farmer working in a green vegetable field",description:"Growing sustainable livelihoods and stronger food systems."},
    {key:"p3Title",name:"Education",src:"assets/images/education_classroom.jpg",alt:"Students learning together in a classroom",description:"Opening pathways through learning and knowledge."},
    {key:"p4Title",name:"Technology",src:"assets/images/technology_robotics.jpg",alt:"Young learner developing practical robotics skills",description:"Building digital confidence and future-ready skills."},
    {key:"p5Title",name:"Humanitarian Development",src:"assets/images/humanitarian_food_support.jpg",alt:"Community volunteers supporting local families",description:"Standing alongside people with dignity and care."}
  ];
  let currentSlide = 0;
  let slideTimer = null;
  let slidePaused = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slideRoot = document.getElementById("hero-slideshow");
  const slideImage = document.getElementById("hero-slide-image");
  const slideTitle = document.getElementById("hero-slide-pillar");
  const slideDescription = document.getElementById("hero-slide-description");
  const slideDots = Array.from(document.querySelectorAll(".slideshow-dot"));
  const slideCurrent = document.getElementById("slide-current");

  function closeMenu() {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
  menuToggle.addEventListener("click", function () {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });

  function updateSlideshowLanguage(dictionary) {
    if (slideTitle) slideTitle.textContent = dictionary[pillars[currentSlide].key] || pillars[currentSlide].name;
    if (slideDescription) slideDescription.textContent = currentSlide === 0 ? (dictionary.saoTomeSlideDescription || pillars[currentSlide].description) : pillars[currentSlide].description;
  }
  function setLanguage(lang) {
    lang = ["pt", "en", "fr"].includes(lang) ? lang : "pt";
    const dictionary = translations[lang];
    document.documentElement.lang = lang in translations ? lang : "en";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dictionary[key] !== undefined) el.innerHTML = dictionary[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dictionary[key] !== undefined) el.setAttribute("placeholder", dictionary[key]);
    });
    languageSelect.value = lang in translations && ["pt","en","fr"].includes(lang) ? lang : "pt";
    const formLanguage = document.getElementById("form-language");
    if (formLanguage) formLanguage.value = languageSelect.value;
    try { localStorage.setItem("fehb-language", languageSelect.value); } catch (_) {}
    updateSlideshowLanguage(dictionary);
  }

  function showSlide(index) {
    currentSlide = (index + pillars.length) % pillars.length;
    const item = pillars[currentSlide];
    if (slideRoot) slideRoot.classList.add("is-changing");
    slideImage.src = item.src;
    slideImage.alt = item.alt;
    slideTitle.textContent = item.name;
    slideDescription.textContent = item.description;
    const dictionary = translations[languageSelect.value] || translations.en;
    updateSlideshowLanguage(dictionary);
    if (slideCurrent) slideCurrent.textContent = String(currentSlide + 1).padStart(2, "0");
    slideDots.forEach((dot, i) => {
      const active = i === currentSlide;
      dot.classList.toggle("is-active", active);
      if (active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    window.setTimeout(() => slideRoot && slideRoot.classList.remove("is-changing"), 220);
  }
  function stopSlideshow() {
    if (slideTimer !== null) window.clearInterval(slideTimer);
    slideTimer = null;
  }
  function startSlideshow() {
    stopSlideshow();
    if (!slidePaused && !document.hidden && slideRoot) {
      slideTimer = window.setInterval(() => showSlide(currentSlide + 1), 5000);
    }
  }
  const prevButton = document.querySelector(".slideshow-prev");
  const nextButton = document.querySelector(".slideshow-next");
  const pauseButton = document.querySelector(".slideshow-pause");
  function updatePauseButton() {
    if (!pauseButton) return;
    pauseButton.textContent = slidePaused ? "▶" : "Ⅱ";
    pauseButton.setAttribute("aria-pressed", String(slidePaused));
    pauseButton.setAttribute("aria-label", slidePaused ? "Play automatic slideshow" : "Pause automatic slideshow");
  }
  if (slideRoot && slideImage && slideTitle && slideDescription && slideDots.length === 6) {
    prevButton.addEventListener("click", () => { showSlide(currentSlide - 1); startSlideshow(); });
    nextButton.addEventListener("click", () => { showSlide(currentSlide + 1); startSlideshow(); });
    slideDots.forEach((dot, i) => dot.addEventListener("click", () => { showSlide(i); startSlideshow(); }));
    pauseButton.addEventListener("click", () => { slidePaused = !slidePaused; updatePauseButton(); startSlideshow(); });
    slideRoot.addEventListener("mouseenter", stopSlideshow);
    slideRoot.addEventListener("mouseleave", startSlideshow);
    slideRoot.addEventListener("focusin", stopSlideshow);
    slideRoot.addEventListener("focusout", event => { if (!slideRoot.contains(event.relatedTarget)) startSlideshow(); });
    document.addEventListener("visibilitychange", startSlideshow);
    showSlide(0);
    updatePauseButton();
    startSlideshow();
  }

  languageSelect.addEventListener("change", event => setLanguage(event.target.value));
  let initialLanguage = "pt";
  try {
    const savedLanguage = localStorage.getItem("fehb-language");
    if (["pt", "en", "fr"].includes(savedLanguage)) initialLanguage = savedLanguage;
  } catch (_) {}
  setLanguage(initialLanguage);
  document.getElementById("year").textContent = new Date().getFullYear();

  if (form) form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const dictionary = translations[languageSelect.value] || translations.en;
    if (!name || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) || !message) {
      formNote.textContent = dictionary.formError;
      return;
    }
    data.set("language", languageSelect.value);
    const submitButton = form.querySelector('[type="submit"]');
    submitButton.disabled = true;
    formNote.textContent = dictionary.formSending;
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Accept": "application/json" }, body: data });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.error || "Contact request failed");
      form.reset();
      document.getElementById("form-language").value = languageSelect.value;
      formNote.textContent = dictionary.formSuccess;
    } catch (error) {
      console.error("FEHB contact form:", error);
      formNote.textContent = dictionary.formSendError;
    } finally {
      submitButton.disabled = false;
    }
  });

  document.querySelectorAll("[data-gallery-filter]").forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.galleryFilter;
      document.querySelectorAll("[data-gallery-filter]").forEach(item => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      document.querySelectorAll(".gallery-item").forEach(item => {
        item.hidden = filter !== "all" && item.dataset.galleryCategory !== filter;
      });
    });
  });

  const lightbox = document.getElementById("image-lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  document.querySelectorAll(".gallery-item").forEach(item => {
    item.addEventListener("click", () => {
      lightboxImage.src = item.dataset.fullImage;
      lightboxImage.alt = item.querySelector("img").alt;
      lightboxCaption.textContent = item.querySelector("span").textContent.trim();
      if (typeof lightbox.showModal === "function") lightbox.showModal();
    });
  });
  document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", event => { if (event.target === lightbox) lightbox.close(); });


  // Show a small WhatsApp invitation on every page load; visitors can dismiss it.
  const whatsappPrompt = document.getElementById("whatsapp-prompt");
  const whatsappPromptClose = document.getElementById("whatsapp-prompt-close");
  if (whatsappPrompt && whatsappPromptClose) {
    whatsappPromptClose.addEventListener("click", () => {
      whatsappPrompt.classList.add("is-closing");
      window.setTimeout(() => whatsappPrompt.remove(), 220);
    });
  }

  const progress = document.getElementById("scroll-progress");
  const backTop = document.querySelector(".back-to-top");
  function updateScrollUI() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (maxScroll > 0 ? window.scrollY / maxScroll * 100 : 0) + "%";
    backTop.classList.toggle("is-visible", window.scrollY > 500);
  }
  window.addEventListener("scroll", updateScrollUI, {passive:true});
  updateScrollUI();

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:.12});
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }
})();