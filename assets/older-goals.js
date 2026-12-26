/* The goals of «كلام وطلاقة · كبار» (teens and adults) in the clinic's format, for the clinic board and the family's board.
 * The app itself keeps them in goals.js (same ids); assets/older-link.js works out each goal's percentage there and saves
 * it with the person's account as ff.older. 80% is the suite's achievement criterion, not a published norm. */
((root) => {
    'use strict';
    const APP = { id: 'fluency', name: 'كلام وطلاقة · كبار', therapistKey: 'fluency-older-therapist', unlocksLevels: false, progress: () => root.FFProgress };
    const SOURCES = { 'asha-fluency': { label: 'ASHA Practice Portal: Fluency Disorders', url: 'https://www.asha.org/practice-portal/clinical-topics/fluency-disorders/',
        note: 'Treatment for adolescents and adults may combine speech modification, stuttering modification, desensitization, self-management and carry-over to daily situations.' } };
    const src = ['asha-fluency'];
    const GOALS = [
        { id: 'fluency', title: 'تشكيل الطلاقة', text: 'يستخدم أدوات الكلام السهل في الكلمات والجمل والقصص.', sources: src, short: [
            { id: 'slower', text: 'يتكلم بمعدل أبطأ في الكلمات والجمل والقصص.', where: 'المعدل الأبطأ' }, { id: 'onset', text: 'يبدأ الصوت بسهولة في الكلمات والجمل والقصص.', where: 'البداية السهلة' }, { id: 'light', text: 'يلمس لمساً خفيفاً في الأصوات الانفجارية والكلمات والجمل.', where: 'اللمس الخفيف' }] },
        { id: 'modification', title: 'تعديل التأتأة', text: 'يتعامل مع التأتأة بهدوء عندما تحدث.', sources: src, short: [
            { id: 'cancel', text: 'يُكمل الكلمة ثم يتوقف ثم يعيدها بنعومة.', where: 'الإلغاء' }, { id: 'pull', text: 'يخرج بهدوء من الكلمة العالقة.', where: 'الانسحاب' }, { id: 'prep', text: 'يتهيأ قبل الكلمات الصعبة.', where: 'التهيئة المسبقة' }] },
        { id: 'breathing', title: 'التنفس', text: 'يتنفس بهدوء قبل الكلام وأثناءه.', sources: src, short: [{ id: 'breath', text: 'يستخدم التنفس الهادئ والمنضبط.', where: 'تمارين التنفس' }] },
        { id: 'carryover', title: 'النقل إلى الكلام الحقيقي', text: 'يستخدم الأدوات في مواقف الحياة اليومية.', sources: src, short: [
            { id: 'conversation', text: 'يستخدم أداة أثناء دقيقة من الكلام الحر.', where: 'المحادثة' }, { id: 'situations', text: 'يجرّب مواقف كلام حقيقية من الأسهل إلى الأصعب.', where: 'لوحة المواقف' }] },
        { id: 'selfManagement', title: 'الإدارة الذاتية والاتجاهات', text: 'يتابع كلامه بنفسه ويتحدث عنه بلطف.', sources: src, short: [
            { id: 'daily', text: 'يُكمل البرنامج اليومي لمدة 14 يوماً.', where: 'التدريب اليومي' }, { id: 'selfRating', text: 'يقيّم كلامه بنفسه بانتظام.', where: 'تقييم اليوم' }, { id: 'kindWords', text: 'يتدرب على كلمات لطيفة عن كلامه.', where: 'كلمات لطيفة' }] }
    ];
    const PLANS = [
        { id: 'P1', title: 'بداية', text: 'التنفس والمعدل الأبطأ والبداية السهلة', goals: ['breath', 'slower', 'onset', 'selfRating'] },
        { id: 'P2', title: 'متوسط', text: 'اللمس الخفيف وتعديل التأتأة', goals: ['light', 'cancel', 'pull', 'daily'] },
        { id: 'P3', title: 'متقدم', text: 'التهيئة والمحادثة والمواقف الحقيقية', goals: ['prep', 'conversation', 'situations', 'kindWords'] }
    ];
    const LEVELS = [20, 40, 60, 80], ACHIEVED = 80, ORDER = PLANS.flatMap(plan => plan.goals);
    const byId = new Map(GOALS.flatMap(goal => goal.short.map(item => [item.id, { ...item, long: goal }])));
    function estimate(child) {
        const out = {};
        for (const [id, g] of Object.entries(child?.ff?.older?.goals || {})) out[id] = { percent: g.percent, sessions: g.done, streak: 0, achieved: g.achieved || null, last: g.last || null, history: g.history || [] };
        return out;
    }
    const suggest = (planIds, achievedIds, limit = 4) => { const seen = new Set([...planIds, ...achievedIds]); return ORDER.filter(id => !seen.has(id)).slice(0, limit); };
    root.InterventionGoals = { MEASURES: {}, estimate, suggest, APP, SOURCES, GOALS, PLANS, LEVELS, ACHIEVED, short: id => byId.get(id) || null };
})(globalThis);
