// Zodiac sign data
const zodiacData = {
    aries: {
        name: "Aries",
        symbol: "♈",
        dates: "March 21 - April 19",
        element: "Fire",
        traits: "Courageous, determined, confident, enthusiastic, optimistic, honest, passionate",
        description: "Aries is the first sign of the zodiac, and that's pretty much how those born under this sign see themselves: first. Aries are the leaders of the pack, first in line to get things going. Whether or not everything gets done depends on the rest of their team, but an Aries won't worry. They're here to start things, not finish them.",
        rulingPlanet: "Mars",
        luckyColor: "Red",
        luckyNumber: "9"
    },
    taurus: {
        name: "Taurus",
        symbol: "♉",
        dates: "April 20 - May 20",
        element: "Earth",
        traits: "Reliable, patient, practical, devoted, responsible, stable",
        description: "Taurus is an earth sign represented by the bull. Like their celestial spirit animal, Taureans enjoy relaxing in serene, bucolic environments surrounded by soft sounds, soothing aromas, and succulent flavors. Taurus is ruled by Venus, the enchanting planet that governs love, beauty, and money.",
        rulingPlanet: "Venus",
        luckyColor: "Green, Pink",
        luckyNumber: "6"
    },
    gemini: {
        name: "Gemini",
        symbol: "♊",
        dates: "May 21 - June 20",
        element: "Air",
        traits: "Gentle, affectionate, curious, adaptable, ability to learn quickly and exchange ideas",
        description: "Gemini is an air sign represented by the twins, Castor and Pollux. Like the celestial twins, Geminis are multifaceted: curious, communicative, and down for anything. Geminis are often mislabeled as two-faced, but that's not quite accurate. Geminis simply contain multitudes.",
        rulingPlanet: "Mercury",
        luckyColor: "Yellow, Light Green",
        luckyNumber: "5"
    },
    cancer: {
        name: "Cancer",
        symbol: "♋",
        dates: "June 21 - July 22",
        element: "Water",
        traits: "Tenacious, highly imaginative, loyal, emotional, sympathetic, persuasive",
        description: "Cancer is a cardinal water sign. Represented by the crab, this crustacean seamlessly weaves between the sea and shore, representing Cancer's ability to exist in both emotional and material realms. Cancers are highly intuitive and their psychic abilities manifest in tangible spaces.",
        rulingPlanet: "Moon",
        luckyColor: "White, Silver",
        luckyNumber: "2, 7"
    },
    leo: {
        name: "Leo",
        symbol: "♌",
        dates: "July 23 - August 22",
        element: "Fire",
        traits: "Creative, passionate, generous, warm-hearted, cheerful, humorous",
        description: "Roll out the red carpet because Leo has arrived. Passionate, loyal, and infamously dramatic, Leo is represented by the lion and these spirited fire signs are the kings and queens of the celestial jungle. They're delighted to embrace their royal status: Vivacious, theatrical, and fiery, Leos love to bask in the spotlight and celebrate themselves.",
        rulingPlanet: "Sun",
        luckyColor: "Gold, Orange",
        luckyNumber: "1, 5"
    },
    virgo: {
        name: "Virgo",
        symbol: "♍",
        dates: "August 23 - September 22",
        element: "Earth",
        traits: "Loyal, analytical, kind, hardworking, practical",
        description: "Virgo is an earth sign historically represented by the goddess of wheat and agriculture, an association that speaks to Virgo's deep-rooted presence in the material world. Virgos are logical, practical, and systematic in their approach to life. This earth sign is a perfectionist at heart and isn't afraid to improve skills through careful and consistent practice.",
        rulingPlanet: "Mercury",
        luckyColor: "Navy Blue, Beige",
        luckyNumber: "5"
    },
    libra: {
        name: "Libra",
        symbol: "♎",
        dates: "September 23 - October 22",
        element: "Air",
        traits: "Cooperative, diplomatic, gracious, fair-minded, social",
        description: "Libra is an air sign represented by the scales (interestingly, the only inanimate object of the zodiac), an association that reflects Libra's fixation on balance and harmony. Libra is obsessed with symmetry and strives to create equilibrium in all areas of life.",
        rulingPlanet: "Venus",
        luckyColor: "Pink, Green",
        luckyNumber: "6"
    },
    scorpio: {
        name: "Scorpio",
        symbol: "♏",
        dates: "October 23 - November 21",
        element: "Water",
        traits: "Resourceful, brave, passionate, stubborn, a true friend",
        description: "Scorpio is one of the most misunderstood signs of the zodiac. Because of its incredible passion and power, Scorpio is often mistaken for a fire sign. In fact, Scorpio is a water sign that derives its strength from the psychic, emotional realm. Scorpio is ruled by Pluto, the planet that governs both destruction and transformation.",
        rulingPlanet: "Pluto",
        luckyColor: "Scarlet, Red, Rust",
        luckyNumber: "8"
    },
    sagittarius: {
        name: "Sagittarius",
        symbol: "♐",
        dates: "November 22 - December 21",
        element: "Fire",
        traits: "Generous, idealistic, great sense of humor",
        description: "Sagittarius is an optimistic fire sign governed by Jupiter, the planet of hope, expansion, and wisdom. Represented by the archer, Sagittarians are always on a quest for knowledge. The last fire sign of the zodiac, Sagittarius launches its many pursuits like blazing arrows, chasing after geographical, intellectual, and spiritual adventures.",
        rulingPlanet: "Jupiter",
        luckyColor: "Purple, Red",
        luckyNumber: "3"
    },
    capricorn: {
        name: "Capricorn",
        symbol: "♑",
        dates: "December 22 - January 19",
        element: "Earth",
        traits: "Responsible, disciplined, self-control, good managers",
        description: "Capricorn is an earth sign represented by the sea goat, a mythological creature with the body of a goat and tail of a fish. Accordingly, Capricorns are skilled at navigating both the material and emotional realms. Capricorns apply an old-school, traditional approach to modern-day endeavors.",
        rulingPlanet: "Saturn",
        luckyColor: "Brown, Black",
        luckyNumber: "4"
    },
    aquarius: {
        name: "Aquarius",
        symbol: "♒",
        dates: "January 20 - February 18",
        element: "Air",
        traits: "Progressive, original, independent, humanitarian",
        description: "Aquarius is an air sign represented by the water bearer, the mystical healer who bestows water, or life, upon the land. Accordingly, Aquarius is the most humanitarian astrological sign. These revolutionary thinkers support the underdog and advocate for innovation, and they're always eager to take on a project that will make the world a better place.",
        rulingPlanet: "Uranus",
        luckyColor: "Light Blue, Silver",
        luckyNumber: "4, 7"
    },
    pisces: {
        name: "Pisces",
        symbol: "♓",
        dates: "February 19 - March 20",
        element: "Water",
        traits: "Compassionate, artistic, intuitive, gentle, wise, musical",
        description: "Pisces, a water sign, is the last constellation of the zodiac. It's symbolized by two fish swimming in opposite directions, representing the constant division of Pisces's attention between fantasy and reality. As the final sign, Pisces has absorbed every lesson — the joys and the pains, the hopes and the fears — of all the other signs.",
        rulingPlanet: "Neptune",
        luckyColor: "Mauve, Lilac, Purple, Violet, Sea Green",
        luckyNumber: "3, 7"
    }
};

// Horoscope messages
const horoscopes = {
    aries: [
        "Today brings new opportunities for leadership. Trust your instincts and take bold action. Your energy is high, so channel it into productive endeavors.",
        "A surprise encounter may change your perspective. Stay open to new ideas and be ready to adapt. Your natural confidence will guide you through any challenges.",
        "Focus on your goals today. Your determination is your greatest asset. Don't be afraid to take the first step toward something you've been considering."
    ],
    taurus: [
        "Take time to appreciate the beauty around you today. Your practical nature will help you make steady progress on important projects.",
        "Stability is important to you, and today you'll find it. Trust in your ability to create lasting foundations in both work and relationships.",
        "Your patience will be rewarded. Something you've been working toward is coming to fruition. Enjoy the moment and celebrate your achievements."
    ],
    gemini: [
        "Communication is key today. Your curiosity will lead you to interesting conversations and new connections. Share your ideas freely.",
        "A busy day ahead, but your adaptability will see you through. Multi-tasking comes naturally to you, so embrace the variety.",
        "Learning something new excites you today. Your mind is sharp and ready to absorb information. Follow your interests wherever they lead."
    ],
    cancer: [
        "Your intuition is strong today. Trust your feelings and let your emotional intelligence guide your decisions. Home and family matters are highlighted.",
        "Nurturing others brings you joy. Take time to care for those you love, but don't forget to care for yourself too.",
        "Emotional clarity comes through reflection. Your sensitivity is a strength, not a weakness. Use it to connect deeply with others."
    ],
    leo: [
        "Your natural charisma shines today. Step into the spotlight and share your creative talents. Others are drawn to your warmth and enthusiasm.",
        "Leadership opportunities arise. Your confidence and generosity make you a natural leader. Don't shy away from taking center stage.",
        "Celebrate yourself today. You deserve recognition for your efforts. Your positive energy is contagious and uplifting to those around you."
    ],
    virgo: [
        "Attention to detail pays off today. Your analytical mind will help you solve problems that others might miss. Take pride in your precision.",
        "Service to others brings fulfillment. Your practical skills are in demand. Help where you can, but remember to set healthy boundaries.",
        "Organization and planning are your strengths. Use them to create order out of chaos. Your methodical approach will lead to success."
    ],
    libra: [
        "Balance and harmony are your focus today. Your diplomatic nature helps resolve conflicts and create peace in your environment.",
        "Partnerships are highlighted. Whether romantic or professional, your ability to see both sides makes you an excellent collaborator.",
        "Beauty and aesthetics matter to you. Surround yourself with things that bring you joy. Your sense of style and grace is appreciated by others."
    ],
    scorpio: [
        "Transformation is in the air. Something old is making way for something new. Trust the process and embrace change.",
        "Your intensity and passion drive you forward. Dive deep into what matters most. Your ability to see beneath the surface is a gift.",
        "Mystery and intrigue surround you today. Your magnetic presence draws others in. Use your power wisely and with integrity."
    ],
    sagittarius: [
        "Adventure calls to you today. Whether physical travel or intellectual exploration, your curiosity leads you to new horizons.",
        "Philosophy and higher learning inspire you. Share your wisdom with others. Your optimism is infectious and uplifting.",
        "Freedom is important to you. Don't let restrictions hold you back. Your adventurous spirit needs room to roam and explore."
    ],
    capricorn: [
        "Your ambition drives you forward today. Set clear goals and work steadily toward them. Your discipline and determination are your greatest assets.",
        "Structure and organization help you succeed. Your practical approach to life creates stability and security. Others admire your work ethic.",
        "Long-term planning pays off. Something you've been building toward is taking shape. Your patience and persistence are being rewarded."
    ],
    aquarius: [
        "Innovation and originality are your strengths today. Think outside the box and don't be afraid to be different. Your unique perspective is valuable.",
        "Humanitarian causes call to you. Use your independence and forward-thinking to make a difference. Your vision for the future inspires others.",
        "Friendship and community matter. Connect with like-minded individuals who share your ideals. Your progressive ideas find support."
    ],
    pisces: [
        "Your intuition and creativity flow freely today. Trust your dreams and artistic impulses. Your sensitivity allows you to connect with deeper truths.",
        "Compassion guides your actions. Your empathy helps others feel understood. Don't forget to protect your own emotional boundaries.",
        "Spirituality and mysticism resonate with you. Take time for reflection and inner work. Your imagination is a powerful tool for transformation."
    ]
};

// Compatibility matrix
const compatibilityMatrix = {
    aries: { fire: 90, air: 80, earth: 60, water: 50, aries: 85, leo: 95, sagittarius: 90, gemini: 85, libra: 80, aquarius: 75, taurus: 60, virgo: 55, capricorn: 65, cancer: 50, scorpio: 45, pisces: 55 },
    taurus: { fire: 60, air: 70, earth: 90, water: 75, aries: 60, leo: 65, sagittarius: 55, gemini: 70, libra: 85, aquarius: 70, taurus: 80, virgo: 95, capricorn: 90, cancer: 85, scorpio: 80, pisces: 80 },
    gemini: { fire: 80, air: 90, earth: 70, water: 60, aries: 85, leo: 80, sagittarius: 85, gemini: 85, libra: 95, aquarius: 90, taurus: 70, virgo: 65, capricorn: 70, cancer: 60, scorpio: 55, pisces: 65 },
    cancer: { fire: 50, air: 60, earth: 75, water: 90, aries: 50, leo: 55, sagittarius: 45, gemini: 60, libra: 75, aquarius: 65, taurus: 85, virgo: 80, capricorn: 75, cancer: 85, scorpio: 95, pisces: 90 },
    leo: { fire: 90, air: 80, earth: 60, water: 55, aries: 95, leo: 85, sagittarius: 90, gemini: 80, libra: 85, aquarius: 75, taurus: 65, virgo: 60, capricorn: 65, cancer: 55, scorpio: 50, pisces: 60 },
    virgo: { fire: 60, air: 65, earth: 90, water: 80, aries: 55, leo: 60, sagittarius: 55, gemini: 65, libra: 80, aquarius: 70, taurus: 95, virgo: 85, capricorn: 90, cancer: 80, scorpio: 75, pisces: 85 },
    libra: { fire: 80, air: 90, earth: 80, water: 75, aries: 80, leo: 85, sagittarius: 80, gemini: 95, libra: 90, aquarius: 85, taurus: 85, virgo: 80, capricorn: 75, cancer: 75, scorpio: 70, pisces: 80 },
    scorpio: { fire: 45, air: 55, earth: 80, water: 90, aries: 45, leo: 50, sagittarius: 40, gemini: 55, libra: 70, aquarius: 60, taurus: 80, virgo: 75, capricorn: 80, cancer: 95, scorpio: 85, pisces: 90 },
    sagittarius: { fire: 90, air: 85, earth: 55, water: 45, aries: 90, leo: 90, sagittarius: 85, gemini: 85, libra: 80, aquarius: 85, taurus: 55, virgo: 55, capricorn: 60, cancer: 45, scorpio: 40, pisces: 50 },
    capricorn: { fire: 65, air: 70, earth: 90, water: 75, aries: 65, leo: 65, sagittarius: 60, gemini: 70, libra: 75, aquarius: 70, taurus: 90, virgo: 90, capricorn: 85, cancer: 75, scorpio: 80, pisces: 75 },
    aquarius: { fire: 75, air: 90, earth: 70, water: 65, aries: 75, leo: 75, sagittarius: 85, gemini: 90, libra: 85, aquarius: 80, taurus: 70, virgo: 70, capricorn: 70, cancer: 65, scorpio: 60, pisces: 70 },
    pisces: { fire: 55, air: 65, earth: 80, water: 90, aries: 55, leo: 60, sagittarius: 50, gemini: 65, libra: 80, aquarius: 70, taurus: 80, virgo: 85, capricorn: 75, cancer: 90, scorpio: 90, pisces: 85 }
};

// Tab switching functionality
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.getAttribute('data-tab');
        
        // Remove active class from all tabs and content
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked tab and corresponding content
        btn.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

// Horoscope functionality
document.getElementById('get-horoscope').addEventListener('click', () => {
    const sign = document.getElementById('horoscope-sign').value;
    const resultBox = document.getElementById('horoscope-result');
    
    if (!sign) {
        resultBox.innerHTML = '<p style="color: #ff6b6b;">Please select a zodiac sign first.</p>';
        resultBox.classList.add('show');
        return;
    }
    
    const messages = horoscopes[sign];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    const signData = zodiacData[sign];
    
    resultBox.innerHTML = `
        <div class="horoscope-text">
            <h3 style="color: #a8d8ff; margin-bottom: 15px;">${signData.symbol} ${signData.name} - Daily Horoscope</h3>
            <p>${randomMessage}</p>
        </div>
    `;
    resultBox.classList.add('show');
});

// Zodiac card click functionality
document.querySelectorAll('.zodiac-card').forEach(card => {
    card.addEventListener('click', () => {
        const sign = card.getAttribute('data-sign');
        const data = zodiacData[sign];
        const detailBox = document.getElementById('zodiac-detail');
        
        detailBox.innerHTML = `
            <div class="zodiac-detail-content">
                <h3>${data.symbol} ${data.name}</h3>
                <p><strong>Dates:</strong> ${data.dates}</p>
                <p><strong>Element:</strong> ${data.element}</p>
                <p><strong>Ruling Planet:</strong> ${data.rulingPlanet}</p>
                <p><strong>Lucky Color:</strong> ${data.luckyColor}</p>
                <p><strong>Lucky Number:</strong> ${data.luckyNumber}</p>
                <p><strong>Key Traits:</strong> ${data.traits}</p>
                <p><strong>Description:</strong> ${data.description}</p>
            </div>
        `;
        detailBox.classList.add('show');
        
        // Scroll to detail
        detailBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
});

// Compatibility checker
document.getElementById('check-compatibility').addEventListener('click', () => {
    const sign1 = document.getElementById('sign1').value;
    const sign2 = document.getElementById('sign2').value;
    const resultBox = document.getElementById('compatibility-result');
    
    if (!sign1 || !sign2) {
        resultBox.innerHTML = '<p style="color: #ff6b6b;">Please select both signs.</p>';
        resultBox.classList.add('show');
        return;
    }
    
    if (sign1 === sign2) {
        resultBox.innerHTML = `
            <div class="compatibility-description">
                <div class="compatibility-score">100%</div>
                <p>You share the same sign! This creates a deep understanding, but you may need to work on complementing each other's strengths and weaknesses.</p>
            </div>
        `;
        resultBox.classList.add('show');
        return;
    }
    
    const score = compatibilityMatrix[sign1][sign2];
    const sign1Data = zodiacData[sign1];
    const sign2Data = zodiacData[sign2];
    
    let description = '';
    if (score >= 85) {
        description = `Excellent compatibility! ${sign1Data.name} and ${sign2Data.name} create a harmonious and dynamic partnership. Your energies complement each other beautifully.`;
    } else if (score >= 70) {
        description = `Good compatibility! ${sign1Data.name} and ${sign2Data.name} can form a strong bond with understanding and effort. Your differences can actually strengthen your connection.`;
    } else if (score >= 60) {
        description = `Moderate compatibility. ${sign1Data.name} and ${sign2Data.name} may face some challenges, but with patience and communication, you can build a meaningful relationship.`;
    } else {
        description = `Challenging compatibility. ${sign1Data.name} and ${sign2Data.name} have different approaches to life, but opposites can attract. It will require extra effort and understanding.`;
    }
    
    resultBox.innerHTML = `
        <div class="compatibility-description">
            <div class="compatibility-score">${score}%</div>
            <p><strong>${sign1Data.symbol} ${sign1Data.name} & ${sign2Data.symbol} ${sign2Data.name}</strong></p>
            <p>${description}</p>
        </div>
    `;
    resultBox.classList.add('show');
});

// Birth chart generator
document.getElementById('generate-chart').addEventListener('click', () => {
    const birthDate = document.getElementById('birth-date').value;
    const birthTime = document.getElementById('birth-time').value;
    const birthLocation = document.getElementById('birth-location').value;
    const resultBox = document.getElementById('chart-result');
    const canvas = document.getElementById('chart-canvas');
    
    if (!birthDate) {
        resultBox.innerHTML = '<p style="color: #ff6b6b;">Please enter your birth date.</p>';
        resultBox.classList.add('show');
        return;
    }
    
    const date = new Date(birthDate);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    // Determine zodiac sign from date
    let sign = '';
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) sign = 'aries';
    else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) sign = 'taurus';
    else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) sign = 'gemini';
    else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) sign = 'cancer';
    else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) sign = 'leo';
    else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) sign = 'virgo';
    else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) sign = 'libra';
    else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) sign = 'scorpio';
    else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) sign = 'sagittarius';
    else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) sign = 'capricorn';
    else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) sign = 'aquarius';
    else sign = 'pisces';
    
    const signData = zodiacData[sign];
    
    resultBox.innerHTML = `
        <div class="zodiac-detail-content">
            <h3>Your Birth Chart</h3>
            <p><strong>Birth Date:</strong> ${date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            ${birthTime ? `<p><strong>Birth Time:</strong> ${birthTime}</p>` : ''}
            ${birthLocation ? `<p><strong>Birth Location:</strong> ${birthLocation}</p>` : ''}
            <p><strong>Sun Sign:</strong> ${signData.symbol} ${signData.name}</p>
            <p><strong>Element:</strong> ${signData.element}</p>
            <p><strong>Ruling Planet:</strong> ${signData.rulingPlanet}</p>
        </div>
    `;
    resultBox.classList.add('show');
    
    // Draw simple astrological chart
    drawChart(canvas, sign);
});

function drawChart(canvas, sign) {
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 150;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw outer circle
    ctx.strokeStyle = '#a8d8ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.stroke();
    
    // Draw inner circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.7, 0, 2 * Math.PI);
    ctx.stroke();
    
    // Draw center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.3, 0, 2 * Math.PI);
    ctx.stroke();
    
    // Draw 12 divisions (houses)
    const signs = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 
                   'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
    const symbols = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
    
    for (let i = 0; i < 12; i++) {
        const angle = (i * 30 - 90) * Math.PI / 180;
        const x1 = centerX + radius * Math.cos(angle);
        const y1 = centerY + radius * Math.sin(angle);
        const x2 = centerX + radius * 0.3 * Math.cos(angle);
        const y2 = centerY + radius * 0.3 * Math.sin(angle);
        
        // Draw house line
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        
        // Draw zodiac symbol
        const symbolX = centerX + (radius + 20) * Math.cos(angle);
        const symbolY = centerY + (radius + 20) * Math.sin(angle);
        ctx.font = '24px Arial';
        ctx.fillStyle = '#a8d8ff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(symbols[i], symbolX, symbolY);
    }
    
    // Highlight current sign
    const signIndex = signs.findIndex(s => s.toLowerCase() === sign);
    if (signIndex !== -1) {
        const angle = (signIndex * 30 - 90) * Math.PI / 180;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius + 5, angle - 0.1, angle + 0.1);
        ctx.stroke();
    }
    
    // Draw center symbol
    ctx.font = '48px Arial';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(zodiacData[sign].symbol, centerX, centerY);
}

// Set today's date as default for birth date input
document.getElementById('birth-date').setAttribute('max', new Date().toISOString().split('T')[0]);

