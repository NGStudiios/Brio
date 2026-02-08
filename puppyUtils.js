const breedWeightData = {
    "Chihuahua": {
        male: { min: [0.1, 0.4, 0.8, 1.1, 1.4, 1.7, 2.0], max: [0.3, 0.8, 1.3, 1.8, 2.2, 2.6, 3.0] },
        female: { min: [0.1, 0.3, 0.7, 1.0, 1.3, 1.6, 1.8], max: [0.2, 0.7, 1.1, 1.6, 2.0, 2.4, 2.8] }
    },
    "Caniche (Poodle)": {
        male: { min: [0.2, 0.5, 1.0, 1.8, 2.5, 3.0, 4.0], max: [0.4, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0] },
        female: { min: [0.2, 0.4, 0.9, 1.6, 2.3, 2.8, 3.5], max: [0.4, 0.9, 1.8, 2.7, 3.8, 4.7, 5.5] }
    },
    "Bichón Maltés": {
        male: { min: [0.2, 0.5, 1.0, 1.6, 2.2, 2.7, 3.0], max: [0.4, 1.0, 1.8, 2.6, 3.5, 4.0, 4.5] },
        female: { min: [0.15, 0.4, 0.9, 1.4, 2.0, 2.5, 2.8], max: [0.3, 0.9, 1.6, 2.3, 3.2, 3.7, 4.2] }
    },
    "Dachshund": {
        male: { min: [0.3, 0.8, 1.5, 2.5, 3.5, 4.5, 5.5], max: [0.6, 1.5, 2.5, 4.0, 5.5, 6.5, 8.0] },
        female: { min: [0.3, 0.7, 1.3, 2.2, 3.2, 4.2, 5.0], max: [0.5, 1.3, 2.2, 3.6, 5.0, 6.0, 7.5] }
    },
    "Pug": {
        male: { min: [0.5, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0], max: [0.8, 2.0, 3.0, 4.5, 6.0, 7.0, 8.0] },
        female: { min: [0.4, 0.9, 1.8, 2.8, 3.8, 4.8, 5.8], max: [0.7, 1.8, 2.7, 4.0, 5.5, 6.5, 7.5] }
    },
    "Beagle": {
        male: { min: [0.6, 1.5, 3.0, 4.5, 6.0, 8.0, 10.0], max: [1.2, 3.0, 4.5, 6.5, 9.0, 11.0, 13.0] },
        female: { min: [0.5, 1.4, 2.8, 4.0, 5.5, 7.5, 9.0], max: [1.1, 2.8, 4.0, 6.0, 8.5, 10.0, 12.0] }
    },
    "Border Collie": {
        male: { min: [0.8, 2.0, 3.5, 5.5, 8.0, 11.0, 14.0], max: [1.5, 4.0, 5.5, 8.0, 12.0, 15.0, 18.0] },
        female: { min: [0.7, 1.8, 3.2, 5.0, 7.5, 10.0, 13.0], max: [1.4, 3.5, 5.0, 7.5, 11.0, 14.0, 17.0] }
    },
    "Cocker Spaniel": {
        male: { min: [0.7, 1.8, 3.0, 4.5, 6.5, 8.0, 10.0], max: [1.4, 3.5, 4.5, 6.5, 9.0, 11.0, 13.0] },
        female: { min: [0.6, 1.6, 2.8, 4.0, 6.0, 7.5, 9.0], max: [1.3, 3.2, 4.0, 6.0, 8.5, 10.0, 12.0] }
    },
    "Jack Russell": {
        male: { min: [0.4, 1.0, 2.0, 3.0, 4.5, 5.5, 6.5], max: [0.8, 2.0, 3.0, 4.5, 6.0, 7.0, 8.0] },
        female: { min: [0.3, 0.9, 1.8, 2.8, 4.0, 5.0, 6.0], max: [0.7, 1.8, 2.7, 4.0, 5.5, 6.5, 7.5] }
    },
    "Labrador Retriever": {
        male: { min: [1.0, 3.0, 5.0, 8.0, 12.0, 18.0, 23.0], max: [2.0, 5.0, 7.0, 11.0, 18.0, 25.0, 30.0] },
        female: { min: [0.8, 2.5, 4.5, 7.0, 11.0, 16.0, 20.0], max: [1.8, 4.5, 6.5, 10.0, 16.0, 22.0, 27.0] }
    },
    "Golden Retriever": {
        male: { min: [1.0, 3.0, 5.0, 8.0, 12.0, 18.0, 23.0], max: [2.0, 5.0, 7.0, 11.0, 18.0, 25.0, 30.0] },
        female: { min: [0.8, 2.5, 4.5, 7.0, 11.0, 16.0, 20.0], max: [1.8, 4.5, 6.5, 10.0, 16.0, 22.0, 27.0] }
    },
    "Pastor Alemán": {
        male: { min: [1.2, 3.0, 5.0, 9.0, 14.0, 20.0, 25.0], max: [2.5, 6.0, 8.0, 13.0, 20.0, 26.0, 32.0] },
        female: { min: [1.0, 2.8, 4.5, 8.0, 13.0, 18.0, 22.0], max: [2.2, 5.5, 7.0, 12.0, 18.0, 24.0, 30.0] }
    },
    "Boxer": {
        male: { min: [1.0, 3.0, 5.0, 8.0, 13.0, 18.0, 23.0], max: [2.0, 5.0, 7.0, 12.0, 18.0, 24.0, 30.0] },
        female: { min: [0.8, 2.5, 4.5, 7.0, 11.0, 16.0, 21.0], max: [1.8, 4.5, 6.5, 10.5, 16.0, 22.0, 28.0] }
    },
    "Dálmata": {
        male: { min: [0.9, 2.5, 5.0, 8.0, 12.0, 18.0, 22.0], max: [1.8, 5.0, 7.0, 12.0, 18.0, 24.0, 28.0] },
        female: { min: [0.8, 2.3, 4.5, 7.0, 11.0, 16.0, 19.0], max: [1.6, 4.5, 6.5, 10.0, 16.0, 21.0, 24.0] }
    },
    "Husky Siberiano": {
        male: { min: [0.9, 2.5, 5.0, 8.0, 12.0, 18.0, 22.0], max: [1.8, 5.0, 7.0, 12.0, 18.0, 24.0, 28.0] },
        female: { min: [0.8, 2.3, 4.5, 7.0, 11.0, 16.0, 19.0], max: [1.6, 4.5, 6.5, 10.0, 16.0, 21.0, 24.0] }
    },
    "Rottweiler": {
        male: { min: [1.5, 3.5, 6.0, 10.0, 16.0, 24.0, 30.0], max: [3.0, 7.5, 9.0, 15.0, 24.0, 32.0, 38.0] },
        female: { min: [1.2, 3.2, 5.5, 9.0, 15.0, 22.0, 28.0], max: [2.8, 7.0, 8.0, 13.0, 22.0, 30.0, 36.0] }
    },
    "Bernés de la Montaña": {
        male: { min: [1.8, 4.0, 7.0, 12.0, 20.0, 28.0, 35.0], max: [3.5, 8.0, 10.0, 18.0, 28.0, 38.0, 45.0] },
        female: { min: [1.5, 3.5, 6.5, 11.0, 18.0, 25.0, 32.0], max: [3.2, 7.5, 9.0, 16.0, 26.0, 35.0, 42.0] }
    },
    "Mestizo chico": "Chihuahua",
    "Mestizo mediano": "Border Collie",
    "Mestizo grande": "Labrador Retriever"
};

const getPhases = (ageInWeeks) => {
    const phases = [
        { id: 1, start: 0, end: 2, name: "Neonatal", icon: "🍼" },
        { id: 2, start: 2, end: 4, name: "Transición", icon: "👁️" },
        { id: 3, start: 4, end: 12, name: "Socialización", icon: "🐾" },
        { id: 4, start: 12, end: 24, name: "Juvenil", icon: "🦴" },
        { id: 5, start: 24, end: 52, name: "Adolescencia", icon: "🐕" },
        { id: 6, start: 52, end: 156, name: "Adultez Joven", icon: "🌟" },
        { id: 7, start: 156, end: 364, name: "Adultez Madura", icon: "🏆" },
        { id: 8, start: 364, end: 520, name: "Senior Temprano", icon: "🍵" },
        { id: 9, start: 520, end: 9999, name: "Senior Avanzado", icon: "👑" }
    ];
    const current = phases.find(p => ageInWeeks >= p.start && ageInWeeks < p.end) || phases[phases.length - 1];
    const next = phases[phases.indexOf(current) + 1] || null;
    return { current, next };
};

const getDetailedAge = (birthDateString) => {
    const [year, month, day] = birthDateString.split('-').map(Number);
    const birth = new Date(year, month - 1, day);
    const now = new Date();
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();
    if (days < 0) {
        months--;
        days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }
    const totalDays = Math.floor((now - birth) / (1000 * 60 * 60 * 24));
    return { years, months, weeks: Math.floor(days / 7), days: days % 7, totalDays, totalMonths: (years * 12) + months, totalWeeks: Math.floor(totalDays / 7), birthFixed: birth };
};

const getIdealWeightRange = (breed, totalDays, gender = 'male') => {
    let lookupBreed = breed;
    if (breedWeightData[breed] && typeof breedWeightData[breed] === 'string') {
        lookupBreed = breedWeightData[breed];
    }

    const breedSet = breedWeightData[lookupBreed] || breedWeightData["Labrador Retriever"];
    const data = breedSet[gender] || breedSet['male'];

    const months = totalDays / 30.44;
    const mIdx = Math.floor(months);
    const fraction = months - mIdx;

    const getVal = (curve) => {
        const v1 = curve[Math.min(mIdx, curve.length - 1)];
        const v2 = curve[Math.min(mIdx + 1, curve.length - 1)];
        return v1 + (v2 - v1) * fraction;
    };

    const min = getVal(data.min);
    const max = getVal(data.max);

    return {
        min: min.toFixed(1),
        max: max.toFixed(1),
        ideal: ((min + max) / 2).toFixed(1)
    };
};

window.breedWeightData = breedWeightData;
window.getPhases = getPhases;
window.getDetailedAge = getDetailedAge;
window.getIdealWeightRange = getIdealWeightRange;
