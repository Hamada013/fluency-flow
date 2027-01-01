/* The film library. Every line: Arabic exactly as it is spoken (Syrian, vowelled), English, and its scene.
 * Scene: p = pictures [name, middle x %, bottom %, height %, move], b = speech bubbles [x %, top %, kind, ar, en],
 * dots = [all, lit], chain = 0|1 (1: one part comes late), wave = soft|hard|even|pause|days, meter = 1-4, years, berg, grow, big = [ar, en].
 * kind: know | support | tool | share. go = the practice that the film opens. */
window.FILMS = [
  { id: 'k1', age: 'kids', kind: 'know', ar: 'ما هي التأتأة؟', en: 'What is stuttering?', for: ['للأهل', 'For parents'], lines: [
    ['مَرَّات الكِلْمِة بْتِتْكَرَّر، أَو بِتْطُوْل، أَو بِتْعَلِّق شْوَيّ. هَيْ اسْمْهَا تَأْتَأَة.', 'Sometimes a word repeats, or stretches, or gets stuck for a moment. This is called stuttering.', { p: [['boy', 50, 2, 74]], b: [[20, 12, 'rep', 'بَ بَ بَابا', 'b- b- ball'], [79, 10, 'long', 'ســـــمكة', 'ffffish'], [82, 50, 'block', 'كتاب', 'book']] }],
    ['أَكْتَر شِي بْتِبْدَا بَيْن السَّنْتَيْن والسِّتّ سْنِيْن.', 'It usually begins between two and six years of age.', { years: 1 }],
    ['وتْلَات وْلَاد مِن كِلّ أَرْبَعَة تَقْرِيْبَاً بِتْرُوْح عَنْهُن مَع الوَقْت. بَس مَا مْنَعْرِف مِيْن، كِرْمَال هَيْك مِنْتَابِع.', 'About three children in every four outgrow it. But nobody knows which ones, and that is why we follow every child.', { p: [['boy', 17, 14, 58, 'hop'], ['girl', 39, 14, 58, 'hop'], ['schoolgirl', 61, 14, 58, 'hop'], ['student', 83, 14, 58]], tick: [17, 39, 61] }],
    ['مَا حَدَا غَلْطَان. إِلْهَا عَلَاقَة بِالوِرَاثَة، وبِطَرِيْقِة شِغْل الدِّمَاغ وَقْت الحَكِي.', 'Nobody did anything wrong. It has to do with family history, and with how the brain works during talking.', { p: [['h-walk', 50, 4, 88]] }],
    ['اسْمَعُوا شُو عَم يْقُوْل الوَلَد، مُو كِيْف عَم يْقُوْل. احْكُوا إِنْتُوا عَلَى مَهِل، وخَلُّوه يْكَمِّل.', 'Listen to what your child says, not to how it is said. Talk slowly yourselves, and let your child finish.', { p: [['h-listen', 50, 3, 90]] }],
    ['وإِذَا صَار الحَكِي يِتْعِبُه، أَو صَار يِتْجَنَّب الحَكِي، احْكُوا مَع اخْتِصَاصِي النُّطْق.', 'If talking becomes hard work, or your child starts to avoid it, speak with a speech therapist.', { p: [['h-rate', 42, 4, 84]], b: [[84, 12, 'plain', 'نسأل', 'Let us ask']] }]] },
  { id: 'k2', age: 'kids', kind: 'support', ar: 'كلمات لولو', en: 'Lulu’s words', for: ['للأطفال', 'For children'], lines: [
    ['هَيْ لُولُو. لُولُو بِتْحِبّ تِحْكِي.', 'This is Lulu. Lulu loves to talk.', { bg: 'pond', p: [['turtle', 50, 8, 52, 'walk']] }],
    ['مَرَّات كِلْمِتْهَا بِتْنُطّ مِتْل الضِّفْدَع: بَ، بَ، بَحِر!', 'Sometimes her word hops like a frog: s, s, sea!', { bg: 'pond', p: [['turtle', 32, 8, 46], ['frog', 78, 8, 44, 'hop']], b: [[42, 8, 'rep', 'بَ بَ بَحر', 's- s- sea']] }],
    ['الضِّفْدَع قَال: مُو مِشْكْلِة، أَنَا نَاطْرِك.', 'The frog said: That is fine. I can wait.', { bg: 'pond', p: [['turtle', 30, 8, 46], ['frog', 72, 8, 50]], b: [[70, 6, 'plain', 'ناطرِك', 'I can wait']] }],
    ['لُولُو كَمَّلِت حِكَايِتْهَا، والكِلّ انْبَسَط!', 'Lulu finished her story, and everyone was happy!', { bg: 'pond', p: [['bee', 24, 50, 26, 'float'], ['turtle', 36, 6, 46, 'hop'], ['frog', 72, 6, 46, 'hop']] }],
    ['وإِنْتُوا كَمَان، احْكُوا عَلَى مَهِلْكُن. نِحْنَا عَم نِسْمَعْكُن.', 'And you too: take your time. We are listening.', { p: [['h-dinner', 50, 6, 78]] }]] },
  { id: 'k3', age: 'kids', kind: 'tool', go: 'story', ar: 'كلام السلحفاة', en: 'Turtle talk', for: ['للأطفال', 'For children'], lines: [
    ['الأَرْنَب بْيِرْكُض بِسُرْعَة. والسِّلِحْفَاة بْتِمْشِي عَلَى مَهِل.', 'The rabbit runs fast. The turtle walks slowly.', { bg: 'pond', p: [['rabbit', 50, 42, 34, 'run'], ['turtle', 50, 6, 38, 'walk']] }],
    ['وَقْت مْنِحْكِي مِتْل السِّلِحْفَاة، كِلّ كِلْمِة بْتِمْسِك إِيْد الكِلْمِة التَّانْيِة.', 'When we talk like the turtle, every word holds hands with the next word.', { bg: 'pond', hands: [['لولو', 'تحب', 'البحر'], ['Lulu', 'loves', 'the sea']], p: [['turtle', 50, 4, 36, 'walk']] }],
    ['هَلَّق دَوْرْكُن. احْكُوا عَلَى مَهِل، والصُّوْرَة بْتِتْلَوَّن مِن صَوْتْكُن!', 'Now it is your turn. Talk slowly, and your voice will paint the picture!', { paint: 1 }]] },
  { id: 'k4', age: 'kids', kind: 'tool', go: 'frogs', ar: 'ضفادع المقاطع', en: 'Syllable frogs', for: ['للأطفال', 'For children'], lines: [
    ['كِلّ كِلْمِة فِيْهَا نَطَّات صْغِيْرِة.', 'Every word has little hops inside it.', { bg: 'pond', p: [['frog', 28, 8, 52, 'hop'], ['butterfly', 72, 30, 44, 'float']] }],
    ['فَ، رَا، شِة. تْلَات نَطَّات!', 'ba, na, na. Three hops!', { bg: 'pond', hops: [['فَ', 'را', 'شة'], ['ba', 'na', 'na']] }],
    ['كِلّ النَّطَّات قَدّ بَعْض، مِتْل دَقّ الطَّبِل.', 'All the hops are the same size, like the beat of a drum.', { bg: 'pond', hops: [['●', '●', '●'], ['●', '●', '●']] }],
    ['هَلَّق نُطُّوا مَعْنَا!', 'Now hop with us!', { bg: 'pond', p: [['boy', 28, 2, 66, 'hop'], ['frog', 52, 4, 42, 'hop'], ['girl', 76, 2, 66, 'hop']] }]] },
  { id: 's1', age: 'school', kind: 'know', ar: 'ماذا يحدث عندما أتأتئ؟', en: 'What happens when I stutter?', for: ['لي', 'For me'], lines: [
    ['وَقْت مْنِحْكِي، الفِكْرَة والنَّفَس والصَّوْت والشَّفَايِف بْيِشْتِغْلُوا سَوَا، مِتْل الفَرِيْق.', 'When we talk, the idea, the breath, the voice and the lips work together like a team.', { chain: 0 }],
    ['ووَقْت التَّأْتَأَة، بِيْضِيْع التَّوْقِيْت بَيْنَاتْهُن لَحْظَة. هَاد كِلّ شِي.', 'When you stutter, their timing slips for a moment. That is all.', { chain: 1 }],
    ['بِالعَالَم فِي أَكْتَر مِن تَمَانِيْن مِلْيُوْن إِنْسَان بِيْتَأْتِئ. يَعْنِي وَاحَد مِن كِلّ مِيِّة تَقْرِيْبَاً.', 'More than eighty million people in the world stutter. That is about one in every hundred.', { dots: [100, 1] }],
    ['مَا إِلْهَا عَلَاقَة بِالذَّكَاء، ومَانْهَا غَلْطِة حَدَا.', 'It has nothing to do with being clever, and it is nobody’s mistake.', { p: [['student', 32, 2, 84], ['schoolgirl', 68, 2, 84]] }],
    ['مَرَّات بِتْزِيْد وَقْت الحَمَاس أَو العَجَلِة. وفِي أَيَّام بِتْخِفّ.', 'It can grow when we are excited or in a hurry. On other days it is lighter.', { wave: 'days' }],
    ['فِي أَدَوَات بِتْسَاعِد، وإِنْتُوا بْتِخْتَارُوا إِيْمْتَى تِسْتَعْمِلُوْهَا.', 'There are tools that help, and you choose when to use them.', { p: [['pilot', 30, 2, 84], ['plane', 72, 44, 38, 'float']] }]] },
  { id: 's2', age: 'school', kind: 'support', ar: 'فكرتي تستحق أن تُقال', en: 'My idea is worth saying', for: ['لي', 'For me'], lines: [
    ['عِنْدْكُن فِكْرَة حِلْوِة؟ قُوْلُوْهَا، حَتَّى لَو عِلْقِت كِلْمِة.', 'Do you have a good idea? Say it, even if a word gets stuck.', { p: [['schoolgirl', 30, 2, 84]], b: [[68, 18, 'block', 'عندي فكرة!', 'I have an idea!']] }],
    ['الرَّفِيْق المْنِيْح بْيِنْطُر لَيِسْمَع الفِكْرَة كِلّْهَا.', 'A good friend waits to hear the whole idea.', { p: [['c-friends', 50, 2, 88]] }],
    ['إِذَا حَدَا ضِحِك، هَاد تَصَرُّفُه هُوِّة، مُو عَيْب فِيْكُن. خَبّْرُوا حَدَا كْبِيْر بْتِثْقُوا فِيْه.', 'If someone laughs, that is about them, not about you. Tell a grown-up you trust.', { p: [['student', 32, 2, 72], ['teacherf', 70, 2, 88]] }],
    ['الشَّجَاعَة مُو إِنّْكُن مَا تْتَأْتْئُوا. الشَّجَاعَة إِنّْكُن تِحْكُوا.', 'Being brave does not mean never stuttering. Being brave means talking.', { big: ['الشجاعة أن أتكلم', 'Brave means talking'], p: [['plane', 50, 56, 36, 'float']] }]] },
  { id: 's3', age: 'school', kind: 'tool', go: 'fly', ar: 'الطيران المتصل', en: 'One long flight', for: ['لي', 'For me'], lines: [
    ['الطَّيَّارَة مَا بْتِقْلَع بْخَبْطَة. والصَّوْت كَمَان.', 'A plane does not take off with a bang. Neither does a voice.', { wave: 'hard' }],
    ['خَلُّوا أَوَّل صَوْت نَاعِم، وبَعْدَيْن كَبّْرُوه شْوَيّ شْوَيّ.', 'Make the first sound soft, then let it grow little by little.', { wave: 'soft' }],
    ['وارْبُطُوا الكِلْمَات بْبَعْضْهَا، مِتْل خَطّ وَاحِد بِالسَّمَا.', 'Join the words together, like one line across the sky.', { hands: [['نحلة', 'نشيطة', 'تطير'], ['Flo', 'has a', 'plane']], p: [['plane', 50, 6, 42, 'walk']] }],
    ['ومَسْمُوْح تُوْقَفُوا وتَاخْدُوا نَفَس، وَيْن مَا بَدّْكُن.', 'You may stop and breathe, wherever you like.', { wave: 'pause' }],
    ['هَلَّق، صَوْتْكُن هُوِّة المُحَرِّك!', 'Now, your voice is the engine!', { p: [['pilot', 28, 2, 84], ['plane', 72, 44, 38, 'float']] }]] },
  { id: 's4', age: 'school', kind: 'share', ar: 'رسالة إلى معلمي', en: 'To my teacher', for: ['للمعلم', 'For the teacher'], lines: [
    ['مَرْحَبَا. أَنَا عِنْدِي تَأْتَأَة، وبَعْرِف الجَوَاب.', 'Hello. I stutter, and I know the answer.', { p: [['classroom', 50, 2, 92]] }],
    ['عَطُوْنِي وَقْت، ومَا تْكَمّْلُوا الكِلْمِة عَنِّي.', 'Give me time, and please do not finish my word for me.', { p: [['student', 30, 2, 76]], b: [[66, 18, 'block', 'الجواب…', 'The answer…']] }],
    ['وكِلْمِة «خُوْد نَفَس» أَو «عَلَى مَهْلَك» مَا بِتْسَاعِدْنِي. السَّمَع بِيْسَاعِدْنِي.', 'Being told “take a breath” or “slow down” does not help me. Listening does.', { p: [['hear', 32, 2, 82]], b: [[70, 24, 'plain', 'أسمعك', 'I am listening']] }],
    ['خَلُّوْنَا نِتَّفِق قَبِل الدَّرِس كِيْف بْشَارِك.', 'Let us agree before the lesson how I will take part.', { p: [['teacher', 62, 2, 90], ['schoolgirl', 24, 2, 68]] }],
    ['وإِذَا حَدَا ضِحِك، وَقّْفُوه بْهُدُوء. شُكْرَاً إِلْكُن!', 'And if someone laughs, please stop it calmly. Thank you!', { p: [['teacherf', 34, 2, 88], ['happyboy', 76, 0, 66, 'hop']] }]] },
  { id: 'a1', age: 'adult', kind: 'know', ar: 'التأتأة: ماذا نعرف؟', en: 'Stuttering: what we know', for: ['لي', 'For me'], lines: [
    ['وَاحَد بِالمِيِّة تَقْرِيْبَاً مِن النَّاس عِنْدُه تَأْتَأَة.', 'About one person in a hundred stutters.', { dots: [100, 1] }],
    ['تَكْرَار، أَو تَطْوِيْل، أَو وَقْفِة بْتِعْلَق فِيْهَا الكِلْمِة.', 'A repetition, a stretched sound, or a block where the word gets stuck.', { b: [[30, 12, 'rep', 'مَ مَ موعد', 'm- m- meeting'], [66, 38, 'long', 'ســـــامر', 'Ssssam'], [36, 64, 'block', 'قهوة', 'coffee']] }],
    ['إِلْهَا عَلَاقَة بِالوِرَاثَة، وبِطَرِيْقِة شِغْل الدِّمَاغ وَقْت الحَكِي. مَانْهَا ضَعْف بِالشَّخْصِيِّة.', 'It has to do with family history, and with how the brain works during speech. It is not a weak personality.', { chain: 1 }],
    ['التَّوَتُّر مُو هُوِّة السَّبَب، بَس مُمْكِن يْزِيْدْهَا.', 'Tension is not the cause, but it can add to it.', { wave: 'days' }],
    ['والجِزْء المْخَبَّى أَكْبَر: الخَوْف، وتَغْيِيْر الكِلْمَات، والهُرُوْب مِن المَوَاقِف.', 'And the hidden part is bigger: fear, changing words, and avoiding situations.', { berg: 1 }],
    ['فِيْكُن تِشْتِغْلُوا عَلَى الكَلَام، أَو عَلَى الخَوْف، أَو عَلَى التّْنَيْن. القَرَار إِلْكُن.', 'You can work on speech, on the fear, or on both. The decision is yours.', { pick: [['الكلام', 'كلاهما', 'الخوف'], ['Speech', 'Both', 'Fear']] }]] },
  { id: 'a2', age: 'adult', kind: 'support', ar: 'لكلامك قيمة', en: 'What you say matters', for: ['لي', 'For me'], lines: [
    ['كَلَامْكُن إِلُه قِيْمِة، بْكِلّ أَيَّامُه.', 'What you say matters, on every kind of day.', { p: [['g-meeting', 50, 4, 80]] }],
    ['فِي أَيَّام أَسْهَل، وفِي أَيَّام أَصْعَب. هَاد طَبِيْعَة التَّأْتَأَة، مُو فَشَل.', 'There are easier days and harder days. That is how stuttering is. It is not failure.', { wave: 'days' }],
    ['كِلّ مَرَّة بْتِحْكُوا فِيْهَا بَدَل مَا تِهْرُبُوا، عَالَمْكُن بْيِكْبَر شْوَيّ.', 'Every time you speak instead of avoiding, your world grows a little.', { grow: 1 }],
    ['وفِيْكُن تْقُوْلُوا بْبَسَاطَة: عِنْدِي تَأْتَأَة، فَبَاخُد وَقْتِي.', 'And you can simply say: I stutter, so I take my time.', { p: [['g-friends', 50, 2, 62]], b: [[36, 3, 'plain', 'عندي تأتأة، فباخد وقتي', 'I stutter, so I take my time']] }],
    ['اخْتَارُوا جِمْلِة وِحْدِة لَليُوْم، وقُوْلُوْهَا لَشَخْص وَاحِد.', 'Choose one sentence for today, and say it to one person.', { big: ['جملة واحدة. شخص واحد.', 'One sentence. One person.'] }]] },
  { id: 'a3', age: 'adult', kind: 'tool', go: 'studio', ar: 'من كامل إلى خفيف', en: 'From full to light', for: ['لي', 'For me'], lines: [
    ['مِنْبَلِّش بْكَلَام مْمَدَّد ومُتَّصِل كْتِيْر. هَاد تَمْرِيْن، مُو طَرِيْقِة حَكِي لَكِلّ يُوْم.', 'We begin with speech that is very stretched and joined. It is an exercise, not how you will talk every day.', { meter: 4 }],
    ['بَعْدَيْن مِنْخَفّْفُه: نِصّ، رِبِع، خَفِيْف.', 'Then we make it lighter: half, a quarter, light.', { meter: 1 }],
    ['الهَدَف كَلَام طَبِيْعِي، إِنْتُوا مِرْتَاحِيْن فِيْه ومْسَيْطْرِيْن عَلَيْه.', 'The aim is natural speech that feels comfortable and in your control.', { wave: 'even' }],
    ['اسْمَعُوا، احْكُوا، سَجّْلُوا، واحْكُمُوا بْنَفْسْكُن.', 'Listen, speak, record, and judge for yourselves.', { steps: [['أسمع', 'أتكلم', 'أسجّل', 'أحكم'], ['Listen', 'Speak', 'Record', 'Judge']] }],
    ['وإِذَا إِجَا يُوْم صَعِب، ارْجَعُوا خَطْوِة. هَاد جِزْء مِن التَّدْرِيْب.', 'When a hard day comes, go back one step. That is part of the training.', { meter: 2 }]] },
  { id: 'a4', age: 'adult', kind: 'share', ar: 'عندما أتكلم معك', en: 'When I talk with you', for: ['للأهل والزملاء', 'For family and colleagues'], lines: [
    ['وَقْت إِحْكِي مَعْكُن، خَلِّيْكُن عَم تِسْمَعُوا.', 'When I talk with you, keep listening.', { p: [['g-family', 50, 3, 70]], b: [[24, 3, 'block', 'مرحبا', 'Hello']] }],
    ['مَا تْكَمّْلُوا الكِلْمِة عَنِّي، حَتَّى لَو عْرِفْتُوْهَا.', 'Please do not finish my word, even if you know it.', { p: [['g-phone', 20, 2, 92]], b: [[64, 30, 'block', 'موعدي الساعة خمسة', 'My appointment is at five']] }],
    ['تْطَلَّعُوا فِيِّي بْشَكِل عَادِي، وانْطُرُوْنِي شْوَيّ.', 'Look at me as you usually do, and wait a little.', { p: [['g-interview', 50, 4, 82]] }],
    ['جَاوْبُوا عَلَى الفِكْرَة، مُو عَلَى الطَّرِيْقَة.', 'Answer the idea, not the way I said it.', { pick: [['الفكرة', '', ''], ['The idea', '', '']] }],
    ['هَيْك بْكُوْن مِرْتَاح. شُكْرَاً.', 'That makes it easy for me. Thank you.', { p: [['g-proud', 50, 2, 92]] }]] }
];
