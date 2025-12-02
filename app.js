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

// Tab switching functionality - Initialize immediately and on DOM ready
window.initTabSwitching = function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    console.log('Initializing tabs, found', tabButtons.length, 'buttons');
    
    tabButtons.forEach((btn, index) => {
        const tabName = btn.getAttribute('data-tab');
        console.log(`Tab ${index}: ${tabName}`);
        
        // Remove any existing listeners
        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);
        
        newBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const tabName = this.getAttribute('data-tab');
            console.log('Tab clicked:', tabName);
            
            // Remove active class from all tabs and content
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            const targetSection = document.getElementById(tabName);
            if (targetSection) {
                targetSection.classList.add('active');
                console.log('Switched to tab:', tabName);
            } else {
                console.error('Tab section not found:', tabName);
            }
        });
    });
};

// Initialize tabs when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.initTabSwitching);
} else {
    window.initTabSwitching();
}

// Horoscope functionality
function initHoroscopeButton() {
    const horoscopeBtn = document.getElementById('get-horoscope');
    if (horoscopeBtn) {
        // Remove existing listener
        const newBtn = horoscopeBtn.cloneNode(true);
        horoscopeBtn.parentNode.replaceChild(newBtn, horoscopeBtn);
        
        newBtn.addEventListener('click', function() {
            // Check premium/limits
    if (!canUseFeature('horoscope')) {
        alert(`You've reached your daily limit of ${userState.horoscopeLimit} horoscopes. Upgrade to Premium for unlimited access!`);
        document.getElementById('premium-modal').style.display = 'block';
        return;
    }
    
            const sign = document.getElementById('horoscope-sign').value;
            const resultBox = document.getElementById('horoscope-result');
            
            if (!sign) {
                resultBox.innerHTML = '<p style="color: #ff6b6b;">Please select a zodiac sign first.</p>';
                resultBox.classList.add('show');
                return;
            }
            
            // Increment count for free users
            if (userState.tier === 'free') {
                userState.horoscopeCount++;
                saveUserState();
            }
            
            const messages = horoscopes[sign];
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            const signData = zodiacData[sign];
            
            resultBox.innerHTML = `
                <div class="horoscope-text">
                    <h3 style="color: #a8d8ff; margin-bottom: 15px;">${signData.symbol} ${signData.name} - Daily Horoscope</h3>
                    <p>${randomMessage}</p>
                    ${userState.tier === 'free' ? '<p style="margin-top: 15px; color: #a8d8ff; font-size: 0.9em;">💎 Upgrade to Premium for AI-enhanced personalized horoscopes!</p>' : ''}
                </div>
            `;
            resultBox.classList.add('show');
        });
}

// Zodiac card click functionality
document.addEventListener('DOMContentLoaded', () => {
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
});

// Compatibility checker
const compatibilityBtn = document.getElementById('check-compatibility');
if (compatibilityBtn) {
    compatibilityBtn.addEventListener('click', () => {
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
const chartBtn = document.getElementById('generate-chart');
if (chartBtn) {
    chartBtn.addEventListener('click', () => {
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
}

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
document.addEventListener('DOMContentLoaded', () => {
    const birthDateInput = document.getElementById('birth-date');
    if (birthDateInput) {
        birthDateInput.setAttribute('max', new Date().toISOString().split('T')[0]);
    }
});

// ========== MONETIZATION & PREMIUM FEATURES ==========

// User subscription state (in real app, this would come from backend)
let userState = {
    tier: 'free', // 'free' or 'premium'
    horoscopeCount: 0,
    horoscopeLimit: 3,
    subscriptionType: null, // 'monthly', 'yearly', 'consultation'
    apiKey: null // Will be set by user
};

// Load user state from localStorage
function loadUserState() {
    const saved = localStorage.getItem('cosmicInsights_userState');
    if (saved) {
        userState = { ...userState, ...JSON.parse(saved) };
    }
    updateUI();
}

// Save user state to localStorage
function saveUserState() {
    localStorage.setItem('cosmicInsights_userState', JSON.stringify(userState));
    updateUI();
}

// Update UI based on user tier
function updateUI() {
    const tierBadge = document.getElementById('user-tier');
    const upgradeBtn = document.getElementById('upgrade-header');
    
    if (userState.tier === 'premium') {
        tierBadge.textContent = 'Premium';
        tierBadge.className = 'tier-badge premium';
        if (upgradeBtn) upgradeBtn.style.display = 'none';
    } else {
        tierBadge.textContent = 'Free';
        tierBadge.className = 'tier-badge free';
        if (upgradeBtn) upgradeBtn.style.display = 'block';
    }
    
    // Update horoscope count
    const countEl = document.getElementById('horoscope-count');
    if (countEl) {
        countEl.textContent = userState.horoscopeCount;
    }
    
    // Update premium section display
    const tierDisplay = document.getElementById('user-tier-display');
    const planDetails = document.getElementById('plan-details');
    if (tierDisplay) {
        if (userState.tier === 'premium') {
            tierDisplay.textContent = 'Premium';
            tierDisplay.className = 'tier-badge premium';
            if (planDetails) {
                planDetails.textContent = `You're on the ${userState.subscriptionType || 'premium'} plan with full access to all features!`;
            }
        } else {
            tierDisplay.textContent = 'Free';
            tierDisplay.className = 'tier-badge free';
            if (planDetails) {
                planDetails.textContent = 'You\'re on the free plan with limited features. Upgrade to unlock premium features!';
            }
        }
    }
    
    // Show/hide premium features
    const relationshipPremium = document.getElementById('relationship-premium');
    if (relationshipPremium) {
        relationshipPremium.style.display = userState.tier === 'premium' ? 'none' : 'flex';
    }
    
    // Chat is available for all users, but premium notice can be shown
    const chatPremiumNotice = document.getElementById('chat-premium-notice');
    if (chatPremiumNotice && userState.tier === 'free') {
        // Only show if they want to use API features
        chatPremiumNotice.style.display = 'none';
    }
}

// Check if user can use a feature
function canUseFeature(feature) {
    if (userState.tier === 'premium') return true;
    
    switch(feature) {
        case 'horoscope':
            return userState.horoscopeCount < userState.horoscopeLimit;
        case 'relationship':
            return false; // Premium only
        case 'chat':
            // Allow free users to chat (with fallback responses)
            return true;
        default:
            return true;
    }
}

// Initialize user state
loadUserState();

// ========== CHAT FUNCTIONALITY ==========

// API Key Configuration (uses config.js, can be overridden by userState)
if (typeof API_CONFIG !== 'undefined') {
    // Use API key from config.js (already set) or allow user override
    if (userState.apiKey) {
        API_CONFIG.apiKey = userState.apiKey;
    }
    // Ensure API type is set
    if (!API_CONFIG.apiType && API_CONFIG.endpoint.includes('generativelanguage.googleapis.com')) {
        API_CONFIG.apiType = 'google';
    }
} else {
    // Fallback if config.js not loaded
    var API_CONFIG = {
        apiKey: userState.apiKey || 'AIzaSyDfBKhPWw7-2LzU_csvdVm-4S2pGNco5Bk',
        endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',
        model: 'gemini-pro',
        apiType: 'google'
    };
}

// Chat window handlers - Initialize immediately and on DOM ready
window.initChatHandlers = function() {
    // Open chat from bubble
    const openChat1 = document.getElementById('open-chat');
    if (openChat1) {
        openChat1.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const chatWindow = document.getElementById('chat-window');
            if (chatWindow) {
                chatWindow.classList.add('active');
                console.log('Chat window opened');
            }
        });
    }
    
    // Open chat from button
    const openChat2 = document.getElementById('open-chat-btn');
    if (openChat2) {
        openChat2.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const chatWindow = document.getElementById('chat-window');
            if (chatWindow) {
                chatWindow.classList.add('active');
                console.log('Chat window opened');
            }
        });
    }
    
    // Close chat
    const closeChat = document.getElementById('close-chat');
    if (closeChat) {
        closeChat.addEventListener('click', function(e) {
            e.preventDefault();
            const chatWindow = document.getElementById('chat-window');
            if (chatWindow) {
                chatWindow.classList.remove('active');
            }
        });
    }
    
    // Send message
    const sendChat = document.getElementById('send-chat');
    if (sendChat) {
        sendChat.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Send button clicked');
            if (window.sendChatMessage) {
                window.sendChatMessage();
            } else {
                console.error('sendChatMessage function not found');
            }
        });
    } else {
        console.error('Send chat button not found');
    }
    
    // Enter key to send
    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                console.log('Enter key pressed');
                if (window.sendChatMessage) {
                    window.sendChatMessage();
                }
            }
        });
    } else {
        console.error('Chat input not found');
    }
    
    // Also make the grandpa image and wrapper clickable
    const grandpaImage = document.querySelector('.grandpa-image');
    const grandpaWrapper = document.querySelector('.grandpa-wrapper');
    const grandpaContainer = document.querySelector('.grandpa-container');
    
    if (grandpaImage) {
        grandpaImage.style.cursor = 'pointer';
        grandpaImage.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Grandpa image clicked');
            const chatWindow = document.getElementById('chat-window');
            if (chatWindow) {
                chatWindow.classList.add('active');
                console.log('Chat window should be open now');
            } else {
                console.error('Chat window element not found');
            }
        });
    }
    
    if (grandpaWrapper) {
        grandpaWrapper.style.cursor = 'pointer';
        grandpaWrapper.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Grandpa wrapper clicked');
            const chatWindow = document.getElementById('chat-window');
            if (chatWindow) {
                chatWindow.classList.add('active');
            }
        });
    }
    
    if (grandpaContainer) {
        grandpaContainer.addEventListener('click', function(e) {
            // Only open chat if clicking on the container itself, not on child elements
            if (e.target === grandpaContainer) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Grandpa container clicked');
                const chatWindow = document.getElementById('chat-window');
                if (chatWindow) {
                    chatWindow.classList.add('active');
                }
            }
        });
    }
};

// Initialize chat when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.initChatHandlers);
} else {
    window.initChatHandlers();
}

window.sendChatMessage = async function() {
    const input = document.getElementById('chat-input');
    if (!input) {
        console.error('Chat input not found');
        return;
    }
    
    const message = input.value.trim();
    if (!message) {
        console.log('No message to send');
        return;
    }
    
    console.log('Sending message:', message);
    
    // Add user message to chat
    if (window.addChatMessage) {
        window.addChatMessage(message, 'user');
    } else {
        console.error('addChatMessage function not found');
    }
    input.value = '';
    
    // Show typing indicator
    const typingId = window.addTypingIndicator ? window.addTypingIndicator() : null;
    
    try {
        // Check if API_CONFIG is available
        if (typeof API_CONFIG === 'undefined') {
            console.warn('⚠️ API_CONFIG not defined, using fallback');
            if (window.removeTypingIndicator && typingId) window.removeTypingIndicator(typingId);
            const response = window.generateAstrologyResponse ? window.generateAstrologyResponse(message) : 'Thanks for your message! I can help with astrology questions. Try asking about horoscopes, zodiac signs, or compatibility! ✨';
            if (window.addChatMessage) {
                window.addChatMessage(response, 'bot');
            }
            return;
        }
        
        // If API key is set, use real AI
        if (API_CONFIG && API_CONFIG.apiKey) {
            console.log('🌙 Using Gemini API for chat');
            
            let response;
            let data;
            
            // Check if using Google Gemini API
            if (API_CONFIG.apiType === 'google' || API_CONFIG.endpoint.includes('generativelanguage.googleapis.com')) {
                console.log('🌙 Using Google Gemini API...');
                // Google Gemini API format
                const apiUrl = `${API_CONFIG.endpoint}?key=${API_CONFIG.apiKey}`;
                
                const requestBody = {
                    contents: [{
                        parts: [{
                            text: `You are an expert professional astrologer with deep knowledge of all aspects of astrology. Answer ANY astrology-related question with comprehensive, accurate, and detailed information. Use your full knowledge of astrology to provide thorough answers.

CORE ASTROLOGY KNOWLEDGE YOU SHOULD USE:

**ZODIAC SIGNS (12 Signs):**
- Aries (♈): March 21 - April 19, Fire sign, Cardinal, ruled by Mars
- Taurus (♉): April 20 - May 20, Earth sign, Fixed, ruled by Venus
- Gemini (♊): May 21 - June 20, Air sign, Mutable, ruled by Mercury
- Cancer (♋): June 21 - July 22, Water sign, Cardinal, ruled by Moon
- Leo (♌): July 23 - August 22, Fire sign, Fixed, ruled by Sun
- Virgo (♍): August 23 - September 22, Earth sign, Mutable, ruled by Mercury
- Libra (♎): September 23 - October 22, Air sign, Cardinal, ruled by Venus
- Scorpio (♏): October 23 - November 21, Water sign, Fixed, ruled by Mars/Pluto
- Sagittarius (♐): November 22 - December 21, Fire sign, Mutable, ruled by Jupiter
- Capricorn (♑): December 22 - January 19, Earth sign, Cardinal, ruled by Saturn
- Aquarius (♒): January 20 - February 18, Air sign, Fixed, ruled by Saturn/Uranus
- Pisces (♓): February 19 - March 20, Water sign, Mutable, ruled by Jupiter/Neptune

**PLANETS AND THEIR MEANINGS:**
- Sun: Core identity, ego, vitality, life force
- Moon: Emotions, instincts, inner self, subconscious
- Mercury: Communication, thinking, learning, travel
- Venus: Love, beauty, relationships, values, money
- Mars: Action, energy, passion, aggression, drive
- Jupiter: Expansion, luck, growth, philosophy, wisdom
- Saturn: Structure, discipline, limitations, karma, responsibility
- Uranus: Innovation, rebellion, sudden change, technology
- Neptune: Dreams, intuition, spirituality, illusion, creativity
- Pluto: Transformation, power, regeneration, deep change

**ASTROLOGY HOUSES (12 Houses):**
1st House: Self, appearance, identity
2nd House: Money, possessions, values
3rd House: Communication, siblings, short trips
4th House: Home, family, roots
5th House: Creativity, romance, children, fun
6th House: Health, work, daily routines
7th House: Partnerships, marriage, relationships
8th House: Transformation, shared resources, mysteries
9th House: Higher learning, travel, philosophy, spirituality
10th House: Career, reputation, public image
11th House: Friends, groups, hopes, dreams
12th House: Subconscious, secrets, spirituality, endings

**ASPECTS:**
- Conjunction (0°): Intense connection
- Sextile (60°): Harmonious opportunity
- Square (90°): Challenge and tension
- Trine (120°): Natural harmony and flow
- Opposition (180°): Polarity and balance

**OTHER TOPICS TO COVER:**
- Birth charts (natal charts) and how to read them
- Transits and how planets affect us
- Moon phases and their meanings
- Mercury retrograde and other planetary retrogrades
- Compatibility between signs (synastry)
- Elements (Fire, Earth, Air, Water) and their meanings
- Modalities (Cardinal, Fixed, Mutable) and their meanings
- Rising signs (Ascendant) and their importance
- Moon signs and their emotional nature
- Planetary returns (Saturn return, Jupiter return, etc.)
- Astrological timing and electional astrology
- Relationship astrology and synastry
- Career and money astrology
- Health astrology
- Predictive astrology techniques

**INSTRUCTIONS:**
- Answer ANY astrology question comprehensively using your full knowledge
- When users say "I'm [sign]", provide detailed information about their sign
- Explain complex concepts clearly and in detail
- Provide practical, actionable advice when appropriate
- Use astrological terminology correctly but explain it clearly
- Be conversational, engaging, and enthusiastic
- If asked about compatibility, explain why signs work well together
- If asked about planets, explain their meanings and influences
- If asked about houses, explain their significance
- Handle any astrology topic: signs, planets, houses, aspects, transits, retrogrades, moon phases, birth charts, compatibility, etc.
- Provide detailed answers (200-500 words for complex topics)
- Always be accurate and use proper astrological knowledge

Handle typos gracefully. Be helpful, specific, and comprehensive. Use your full astrology expertise!

User question: ${message}`
                        }]
                    }],
                    generationConfig: {
                        temperature: 0.9,
                        maxOutputTokens: 1000,
                        topP: 0.95,
                        topK: 40
                    }
                };
                
                console.log('📤 Sending request to Gemini API...');
                response = await fetch(apiUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(requestBody)
                });
                
                console.log('📥 Response status:', response.status, response.statusText);
                
                if (!response.ok) {
                    const errorText = await response.text();
                    console.error('❌ Google API error:', errorText);
                    let errorMessage = 'API request failed';
                    try {
                        const errorJson = JSON.parse(errorText);
                        if (errorJson.error && errorJson.error.message) {
                            errorMessage = errorJson.error.message;
                        }
                    } catch (e) {
                        errorMessage = errorText;
                    }
                    throw new Error(errorMessage);
                }
                
                data = await response.json();
                console.log('✅ API response received:', data);
                
                if (window.removeTypingIndicator && typingId) window.removeTypingIndicator(typingId);
                
                if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) {
                    const botResponse = data.candidates[0].content.parts[0].text;
                    console.log('💬 Bot response:', botResponse);
                    if (window.addChatMessage) {
                        window.addChatMessage(botResponse, 'bot');
                    }
                } else if (data.candidates && data.candidates[0] && data.candidates[0].finishReason) {
                    // Check if response was blocked
                    const finishReason = data.candidates[0].finishReason;
                    if (finishReason === 'SAFETY' || finishReason === 'RECITATION') {
                        throw new Error('Response was blocked by safety filters. Please try rephrasing your question.');
                    } else {
                        throw new Error(`Unexpected finish reason: ${finishReason}`);
                    }
                } else {
                    console.error('❌ Invalid API response format:', data);
                    throw new Error('Invalid API response format');
                }
            } else {
                // OpenAI API format (fallback)
                response = await fetch(API_CONFIG.endpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${API_CONFIG.apiKey}`
                    },
                    body: JSON.stringify({
                        model: API_CONFIG.model,
                        messages: [
                            {
                                role: 'system',
                                content: 'You are a friendly astrology expert and cosmic guide. Provide helpful, personalized astrological advice. Keep responses concise and engaging.'
                            },
                            {
                                role: 'user',
                                content: message
                            }
                        ],
                        max_tokens: 200
                    })
                });
                
                if (!response.ok) {
                    throw new Error('API request failed');
                }
                
                data = await response.json();
                if (window.removeTypingIndicator && typingId) window.removeTypingIndicator(typingId);
                if (data.choices && data.choices[0] && data.choices[0].message) {
                    if (window.addChatMessage) {
                        window.addChatMessage(data.choices[0].message.content, 'bot');
                    }
                } else {
                    throw new Error('Invalid API response');
                }
            }
        } else {
            // Fallback to rule-based responses
            console.log('⚠️ Using fallback responses (API key not set)');
            if (window.removeTypingIndicator && typingId) window.removeTypingIndicator(typingId);
            const response = window.generateAstrologyResponse ? window.generateAstrologyResponse(message) : 'Thanks for your message! I can help with astrology questions. Try asking about horoscopes, zodiac signs, or compatibility! ✨';
            if (window.addChatMessage) {
                window.addChatMessage(response, 'bot');
            }
        }
    } catch (error) {
        console.error('❌ Chat error:', error);
        if (window.removeTypingIndicator && typingId) window.removeTypingIndicator(typingId);
        if (window.addChatMessage) {
            // Show user-friendly error message
            let errorMsg = 'I apologize, but I\'m having trouble connecting to the AI service right now. ';
            if (error.message.includes('API key') || error.message.includes('403') || error.message.includes('401')) {
                errorMsg += 'Please check your API key configuration. ';
            } else if (error.message.includes('SAFETY') || error.message.includes('blocked')) {
                errorMsg += error.message + ' ';
            } else {
                errorMsg += 'Error: ' + error.message + ' ';
            }
            errorMsg += 'For now, I can help with basic astrology questions using my knowledge base!';
            window.addChatMessage(errorMsg, 'bot');
            
            // Also try fallback response immediately
            const fallbackResponse = window.generateAstrologyResponse ? window.generateAstrologyResponse(message) : null;
            if (fallbackResponse) {
                setTimeout(() => {
                    if (window.addChatMessage) {
                        window.addChatMessage('\n\n💡 ' + fallbackResponse, 'bot');
                    }
                }, 500);
            }
        }
    }
};
} // End of sendChatMessage definition

window.addChatMessage = function(text, type) {
    const messagesContainer = document.getElementById('chat-messages');
    if (!messagesContainer) {
        console.error('Chat messages container not found');
        return;
    }
    
    console.log('Adding chat message:', text, type);
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    if (type === 'bot') {
        const img = document.createElement('img');
        img.src = 'image copy.png';
        img.alt = 'Bot';
        avatar.appendChild(img);
    } else {
        // User avatar - simple circle
        avatar.style.background = 'rgba(168, 216, 255, 0.3)';
        avatar.style.borderRadius = '50%';
        avatar.style.display = 'flex';
        avatar.style.alignItems = 'center';
        avatar.style.justifyContent = 'center';
        avatar.style.width = '32px';
        avatar.style.height = '32px';
        avatar.style.fontSize = '20px';
        avatar.textContent = '👤';
    }
    
    const content = document.createElement('div');
    content.className = 'message-content';
    const p = document.createElement('p');
    p.textContent = text;
    content.appendChild(p);
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    messagesContainer.appendChild(messageDiv);
    
    // Scroll to bottom
    setTimeout(() => {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 100);
};

window.addTypingIndicator = function() {
    const messagesContainer = document.getElementById('chat-messages');
    if (!messagesContainer) return null;
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message typing-indicator';
    typingDiv.id = 'typing-' + Date.now();
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    const img = document.createElement('img');
    img.src = 'image copy.png';
    img.alt = 'Bot';
    avatar.appendChild(img);
    
    const content = document.createElement('div');
    content.className = 'message-content';
    content.innerHTML = '<p>Typing...</p>';
    
    typingDiv.appendChild(avatar);
    typingDiv.appendChild(content);
    messagesContainer.appendChild(typingDiv);
    
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    return typingDiv.id;
};

window.removeTypingIndicator = function(id) {
    const typing = document.getElementById(id);
    if (typing) typing.remove();
};

window.generateAstrologyResponse = function(message) {
    const lowerMessage = message.toLowerCase().trim();
    
    // Get zodiac data for detailed responses
    const signNames = {
        'aries': 'Aries', 'taurus': 'Taurus', 'gemini': 'Gemini', 'cancer': 'Cancer',
        'leo': 'Leo', 'virgo': 'Virgo', 'libra': 'Libra', 'scorpio': 'Scorpio',
        'sagittarius': 'Sagittarius', 'capricorn': 'Capricorn', 'aquarius': 'Aquarius', 'pisces': 'Pisces'
    };
    
    // Handle common typos and variations
    const signVariations = {
        'gemmeini': 'gemini', 'gemini': 'gemini', 'gem': 'gemini',
        'aries': 'aries', 'arie': 'aries',
        'taurus': 'taurus', 'taur': 'taurus',
        'cancer': 'cancer', 'canc': 'cancer',
        'leo': 'leo', 'lion': 'leo',
        'virgo': 'virgo', 'virg': 'virgo',
        'libra': 'libra', 'libr': 'libra',
        'scorpio': 'scorpio', 'scorp': 'scorpio',
        'sagittarius': 'sagittarius', 'sag': 'sagittarius', 'sagit': 'sagittarius',
        'capricorn': 'capricorn', 'capr': 'capricorn', 'cap': 'capricorn',
        'aquarius': 'aquarius', 'aqua': 'aquarius',
        'pisces': 'pisces', 'pisc': 'pisces', 'fish': 'pisces'
    };
    
    // Check for "I'm [sign]" or "I am [sign]" patterns
    const imPattern = /(?:i'?m|i am|im)\s+([a-z]+)/i;
    const imMatch = lowerMessage.match(imPattern);
    if (imMatch) {
        const potentialSign = imMatch[1].toLowerCase();
        // Check if it matches a sign variation
        if (signVariations[potentialSign]) {
            const signKey = signVariations[potentialSign];
            const signData = zodiacData[signKey];
            if (signData) {
                return `Oh, you're a ${signData.symbol} **${signData.name}**! That's wonderful! ✨\n\n**Your Sign Details:**\n📅 **Dates:** ${signData.dates}\n🔥 **Element:** ${signData.element}\n🪐 **Ruling Planet:** ${signData.rulingPlanet}\n🎨 **Lucky Color:** ${signData.luckyColor}\n🔢 **Lucky Number:** ${signData.luckyNumber}\n\n**Your Traits:** ${signData.traits}\n\n**About You:** ${signData.description}\n\nWould you like to know your daily horoscope or check your compatibility with other signs? Check out the tabs above! 🌟`;
            }
        }
    }
    
    // Check if asking about a specific sign (even with typos)
    for (const [variation, signKey] of Object.entries(signVariations)) {
        if (lowerMessage.includes(variation)) {
            const signData = zodiacData[signKey];
            if (signData) {
                return `${signData.symbol} **${signData.name}** (${signData.dates})\n\n**Element:** ${signData.element}\n**Ruling Planet:** ${signData.rulingPlanet}\n**Lucky Color:** ${signData.luckyColor}\n**Lucky Number:** ${signData.luckyNumber}\n\n**Traits:** ${signData.traits}\n\n**Description:** ${signData.description}\n\nWant to know more? Check the "Zodiac Signs" tab for detailed information! ⭐`;
            }
        }
    }
    
    // Also check exact sign names
    for (const [key, name] of Object.entries(signNames)) {
        if (lowerMessage.includes(key)) {
            const signData = zodiacData[key];
            if (signData) {
                return `${signData.symbol} **${signData.name}** (${signData.dates})\n\n**Element:** ${signData.element}\n**Ruling Planet:** ${signData.rulingPlanet}\n**Lucky Color:** ${signData.luckyColor}\n**Lucky Number:** ${signData.luckyNumber}\n\n**Traits:** ${signData.traits}\n\n**Description:** ${signData.description}\n\nWant to know more? Check the "Zodiac Signs" tab for detailed information! ⭐`;
            }
        }
    }
    
    if (lowerMessage.includes('horoscope') || lowerMessage.includes('daily horoscope') || lowerMessage.includes('tell') && lowerMessage.includes('horoscope')) {
        return '**Daily Horoscopes** are personalized astrological predictions based on your zodiac sign and the current planetary positions. They provide insights into:\n\n✨ **Love & Relationships** - What to expect in your romantic life\n💼 **Career & Finance** - Opportunities and challenges at work\n🌟 **Health & Wellness** - Tips for maintaining balance\n🎯 **Personal Growth** - Guidance for self-improvement\n\nEach day, the planets align differently, affecting each zodiac sign uniquely. Your daily horoscope helps you navigate these cosmic influences!\n\nTo get your personalized horoscope, go to the "Daily Horoscope" tab and select your zodiac sign! 🔮';
    } else if (lowerMessage.includes('compatibility') || lowerMessage.includes('relationship')) {
        return '**Astrological Compatibility** is based on how well different zodiac signs work together based on their elements, qualities, and planetary rulers.\n\n**Element Compatibility:**\n- Fire signs (Aries, Leo, Sagittarius) work well with Air signs (Gemini, Libra, Aquarius)\n- Earth signs (Taurus, Virgo, Capricorn) work well with Water signs (Cancer, Scorpio, Pisces)\n\nCheck your compatibility with others in the "Compatibility" tab! You can also get detailed relationship advice in the "Relationship Advice" section. 💕';
    } else if (lowerMessage.includes('mercury') || lowerMessage.includes('retrograde')) {
        return '**Mercury Retrograde** occurs when Mercury appears to move backward in the sky (about 3-4 times per year). During this time:\n\n⚠️ Communication can be disrupted\n📱 Technology may malfunction\n🚗 Travel plans might change\n📝 Contracts and agreements need extra review\n\nHowever, it\'s also a great time for reflection, revisiting old projects, and reconnecting with people from your past!\n\nCheck the "Mercury Retrograde" tab for current status and detailed advice! ☿';
    } else if (lowerMessage.includes('zodiac') || lowerMessage.includes('sign') || lowerMessage.includes('what is my sign')) {
        return '**Zodiac Signs** are 12 astrological signs based on the position of the sun at the time of your birth. Each sign has unique traits, elements, and ruling planets:\n\n🔥 **Fire Signs:** Aries, Leo, Sagittarius - Passionate and energetic\n🌍 **Earth Signs:** Taurus, Virgo, Capricorn - Practical and grounded\n💨 **Air Signs:** Gemini, Libra, Aquarius - Intellectual and communicative\n💧 **Water Signs:** Cancer, Scorpio, Pisces - Emotional and intuitive\n\nTo find your sign, check your birth date:\n- If born between March 21-April 19, you\'re an Aries\n- If born between April 20-May 20, you\'re a Taurus\n- And so on...\n\nExplore all 12 zodiac signs in the "Zodiac Signs" tab! Click on any sign to learn detailed information! ⭐';
    } else if (lowerMessage.includes('birth chart') || lowerMessage.includes('chart')) {
        return 'A **Birth Chart** (also called a natal chart) is a map of where all the planets were at the exact moment you were born. It shows:\n\n🌞 Your Sun sign (core personality)\n🌙 Your Moon sign (emotional nature)\n⬆️ Your Rising sign (how others see you)\n🪐 Positions of all planets\n\nGenerate your personalized birth chart in the "Birth Chart" tab! Enter your birth date, time, and location for detailed insights. 🔮';
    } else {
        return 'I\'m here to help with all things astrology! 🌟\n\nI can answer questions about:\n✨ Daily horoscopes and predictions\n⭐ Zodiac signs and their traits\n💕 Compatibility and relationships\n☿ Mercury retrograde\n🔮 Birth charts and natal charts\n\nTry asking me something like:\n- "Tell me about horoscopes"\n- "What is Aries like?"\n- "What\'s my zodiac sign?"\n- "How do zodiac signs work?"\n\nOr use the tabs above to explore different features! For even more detailed AI-powered responses, make sure your API key is configured. ✨';
    }
};;

// Also make it available on window
window.generateAstrologyResponse = generateAstrologyResponse;

// ========== PREMIUM SUBSCRIPTION ==========

// API Key Setup (for user to configure)
function setupAPIKey() {
    const apiKey = prompt('Enter your Google Gemini API key (or leave blank to use current key):');
    if (apiKey && apiKey.trim()) {
        userState.apiKey = apiKey.trim();
        if (typeof API_CONFIG !== 'undefined') {
            API_CONFIG.apiKey = apiKey.trim();
        }
        saveUserState();
        alert('API key saved! You can now use AI-powered chat.');
    }
}

// Add API key setup to settings (can be called from console or added to UI)
window.setupAPIKey = setupAPIKey;

// Log that API is configured
if (typeof API_CONFIG !== 'undefined' && API_CONFIG.apiKey) {
    console.log('✅ Google Gemini API configured and ready!');
    console.log('🔑 API Key:', API_CONFIG.apiKey.substring(0, 10) + '...');
    console.log('🌐 Endpoint:', API_CONFIG.endpoint);
    console.log('🤖 Model:', API_CONFIG.model);
    console.log('📚 The chatbot can now answer ANY astrology question using Gemini AI!');
    console.log('💡 Try asking about: signs, planets, houses, aspects, transits, compatibility, birth charts, moon phases, retrogrades, and more!');
} else {
    console.warn('⚠️ API_CONFIG not found or API key missing. Chat will use fallback responses.');
}

// Relationship Advice Feature (combined with premium check)
const relationshipAdviceBtn = document.getElementById('get-relationship-advice');
if (relationshipAdviceBtn) {
    relationshipAdviceBtn.addEventListener('click', () => {
        // Check premium access first
        if (!canUseFeature('relationship')) {
            document.getElementById('premium-modal').style.display = 'block';
            return;
        }
        
        const yourSign = document.getElementById('your-sign-rel').value;
        const relType = document.getElementById('relationship-type').value;
        const resultBox = document.getElementById('relationship-result');
        
        if (!yourSign) {
            resultBox.innerHTML = '<p style="color: #ff6b6b;">Please select your sign first.</p>';
            resultBox.classList.add('show');
            return;
        }
        
        const signData = zodiacData[yourSign];
        const relationshipAdvice = {
            romantic: [
                `Your ${signData.name} energy brings passion and ${signData.element === 'Fire' ? 'intensity' : signData.element === 'Water' ? 'deep emotional connection' : signData.element === 'Air' ? 'intellectual stimulation' : 'stability'} to romantic relationships. Focus on open communication and understanding your partner's needs.`,
                `As a ${signData.name}, you value ${signData.element === 'Fire' ? 'excitement and adventure' : signData.element === 'Water' ? 'emotional security' : signData.element === 'Air' ? 'mental connection' : 'practical partnership'}. In romance, be patient and let relationships develop naturally.`,
                `Your ${signData.name} nature means you bring ${signData.traits.split(',')[0]} to relationships. Trust your instincts, but also listen to your partner's perspective for a balanced connection.`
            ],
            friendship: [
                `Your ${signData.name} personality makes you a ${signData.element === 'Fire' ? 'loyal and energetic' : signData.element === 'Water' ? 'empathetic and supportive' : signData.element === 'Air' ? 'fun and communicative' : 'reliable and practical'} friend. Focus on maintaining connections through regular communication.`,
                `As a ${signData.name}, you value ${signData.element === 'Fire' ? 'adventure and spontaneity' : signData.element === 'Water' ? 'deep emotional bonds' : signData.element === 'Air' ? 'intellectual conversations' : 'consistency and reliability'} in friendships. Be open to new connections while nurturing existing ones.`,
                `Your ${signData.name} traits of ${signData.traits.split(',')[0]} make you a great friend. Remember to balance giving and receiving support in your friendships.`
            ],
            family: [
                `Your ${signData.name} nature brings ${signData.element === 'Fire' ? 'energy and leadership' : signData.element === 'Water' ? 'nurturing and care' : signData.element === 'Air' ? 'communication and harmony' : 'stability and support'} to family relationships. Focus on understanding and patience with family members.`,
                `As a ${signData.name}, family bonds are important. Your ${signData.traits.split(',')[0]} nature helps create strong family connections. Remember to communicate openly and show appreciation.`,
                `Your ${signData.name} energy influences family dynamics positively. Use your natural ${signData.element} element traits to foster harmony and understanding at home.`
            ],
            work: [
                `Your ${signData.name} personality makes you a ${signData.element === 'Fire' ? 'dynamic and ambitious' : signData.element === 'Water' ? 'intuitive and collaborative' : signData.element === 'Air' ? 'communicative and innovative' : 'reliable and organized'} colleague. Focus on clear communication and teamwork.`,
                `As a ${signData.name}, you bring ${signData.traits.split(',')[0]} to the workplace. Build professional relationships through respect, clear boundaries, and mutual support.`,
                `Your ${signData.name} nature means you work best when you can express your ${signData.element} element energy. Maintain professionalism while staying true to your authentic self.`
            ]
        };
        
        const advice = relationshipAdvice[relType];
        const randomAdvice = advice[Math.floor(Math.random() * advice.length)];
        
        resultBox.innerHTML = `
            <div class="zodiac-detail-content">
                <h3>${signData.symbol} ${signData.name} - ${relType.charAt(0).toUpperCase() + relType.slice(1)} Advice</h3>
                <p>${randomAdvice}</p>
                <p style="margin-top: 20px; color: #a8d8ff;"><strong>Remember:</strong> Astrology provides guidance, but every relationship is unique. Trust your intuition and communicate openly.</p>
        </div>
    `;
        resultBox.classList.add('show');
    });
}

// Premium modal handlers - Initialize immediately
function initPremiumModal() {
    // Close modal button - direct event listener with multiple attempts
    function setupCloseButton() {
        const closeModalBtn = document.querySelector('.close-modal');
        if (closeModalBtn) {
            // Remove any existing listeners by cloning
            const newCloseBtn = closeModalBtn.cloneNode(true);
            closeModalBtn.parentNode.replaceChild(newCloseBtn, closeModalBtn);
            
            newCloseBtn.onclick = function(e) {
                e.preventDefault();
                e.stopPropagation();
                const modal = document.getElementById('premium-modal');
                if (modal) {
                    modal.style.display = 'none';
                    console.log('✅ Modal closed via X button');
                }
            };
            
            // Also add event listener as backup
            newCloseBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                const modal = document.getElementById('premium-modal');
                if (modal) {
                    modal.style.display = 'none';
                    console.log('✅ Modal closed via X button (listener)');
                }
            });
        }
    }
    
    // Try to set up close button immediately and on DOM ready
    setupCloseButton();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setupCloseButton);
    }
    
    // Also use event delegation for close button
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('close-modal') || e.target.closest('.close-modal')) {
            e.preventDefault();
            e.stopPropagation();
            const modal = document.getElementById('premium-modal');
            if (modal) {
                modal.style.display = 'none';
                console.log('✅ Modal closed via event delegation');
            }
        }
    });
    
    // Close modal when clicking outside (on the backdrop)
    const modal = document.getElementById('premium-modal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            // Only close if clicking directly on the modal backdrop, not on modal-content
            if (e.target === modal) {
                modal.style.display = 'none';
                console.log('✅ Modal closed by clicking outside');
            }
        });
    }
    
    // Upgrade buttons - open modal
    document.querySelectorAll('.btn-upgrade, .btn-premium, .btn-premium-small, #upgrade-chat').forEach(btn => {
        btn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            const modal = document.getElementById('premium-modal');
            if (modal) {
                modal.style.display = 'block';
                console.log('Modal opened');
                // Re-setup close button when modal opens
                setTimeout(setupCloseButton, 100);
            }
        };
    });
    
    // Subscription button handlers - work in both modal and inline
    function setupSubscribeButtons() {
        document.querySelectorAll('.btn-subscribe').forEach(btn => {
            btn.onclick = function(e) {
                e.preventDefault();
                e.stopPropagation();
                const plan = this.getAttribute('data-plan');
                
                // In a real app, this would process payment
                // For demo, we'll just upgrade the user
                if (confirm(`Upgrade to ${plan} plan? (This is a demo - no payment will be processed)`)) {
                    userState.tier = 'premium';
                    userState.subscriptionType = plan;
                    userState.horoscopeCount = 0; // Reset count
                    saveUserState();
                    
                    alert('Congratulations! You now have Premium access! 🎉');
                    const modal = document.getElementById('premium-modal');
                    if (modal) {
                        modal.style.display = 'none';
                    }
                }
            };
        });
    }
    
    setupSubscribeButtons();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setupSubscribeButtons);
    }
}

// Initialize premium modal handlers
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPremiumModal);
} else {
    initPremiumModal();
}
    const yourSign = document.getElementById('your-sign-rel').value;
    const relType = document.getElementById('relationship-type').value;
    const resultBox = document.getElementById('relationship-result');
    
    if (!yourSign) {
        resultBox.innerHTML = '<p style="color: #ff6b6b;">Please select your sign first.</p>';
        resultBox.classList.add('show');
        return;
    }
    
    const signData = zodiacData[yourSign];
    const relationshipAdvice = {
        romantic: [
            `Your ${signData.name} energy brings passion and ${signData.element === 'Fire' ? 'intensity' : signData.element === 'Water' ? 'deep emotional connection' : signData.element === 'Air' ? 'intellectual stimulation' : 'stability'} to romantic relationships. Focus on open communication and understanding your partner's needs.`,
            `As a ${signData.name}, you value ${signData.element === 'Fire' ? 'excitement and adventure' : signData.element === 'Water' ? 'emotional security' : signData.element === 'Air' ? 'mental connection' : 'practical partnership'}. In romance, be patient and let relationships develop naturally.`,
            `Your ${signData.name} nature means you bring ${signData.traits.split(',')[0]} to relationships. Trust your instincts, but also listen to your partner's perspective for a balanced connection.`
        ],
        friendship: [
            `Your ${signData.name} personality makes you a ${signData.element === 'Fire' ? 'loyal and energetic' : signData.element === 'Water' ? 'empathetic and supportive' : signData.element === 'Air' ? 'fun and communicative' : 'reliable and practical'} friend. Focus on maintaining connections through regular communication.`,
            `As a ${signData.name}, you value ${signData.element === 'Fire' ? 'adventure and spontaneity' : signData.element === 'Water' ? 'deep emotional bonds' : signData.element === 'Air' ? 'intellectual conversations' : 'consistency and reliability'} in friendships. Be open to new connections while nurturing existing ones.`,
            `Your ${signData.name} traits of ${signData.traits.split(',')[0]} make you a great friend. Remember to balance giving and receiving support in your friendships.`
        ],
        family: [
            `Your ${signData.name} nature brings ${signData.element === 'Fire' ? 'energy and leadership' : signData.element === 'Water' ? 'nurturing and care' : signData.element === 'Air' ? 'communication and harmony' : 'stability and support'} to family relationships. Focus on understanding and patience with family members.`,
            `As a ${signData.name}, family bonds are important. Your ${signData.traits.split(',')[0]} nature helps create strong family connections. Remember to communicate openly and show appreciation.`,
            `Your ${signData.name} energy influences family dynamics positively. Use your natural ${signData.element} element traits to foster harmony and understanding at home.`
        ],
        work: [
            `Your ${signData.name} personality makes you a ${signData.element === 'Fire' ? 'dynamic and ambitious' : signData.element === 'Water' ? 'intuitive and collaborative' : signData.element === 'Air' ? 'communicative and innovative' : 'reliable and organized'} colleague. Focus on clear communication and teamwork.`,
            `As a ${signData.name}, you bring ${signData.traits.split(',')[0]} to the workplace. Build professional relationships through respect, clear boundaries, and mutual support.`,
            `Your ${signData.name} nature means you work best when you can express your ${signData.element} element energy. Maintain professionalism while staying true to your authentic self.`
        ]
    };
    
    const advice = relationshipAdvice[relType];
    const randomAdvice = advice[Math.floor(Math.random() * advice.length)];
    
    resultBox.innerHTML = `
        <div class="zodiac-detail-content">
            <h3>${signData.symbol} ${signData.name} - ${relType.charAt(0).toUpperCase() + relType.slice(1)} Advice</h3>
            <p>${randomAdvice}</p>
            <p style="margin-top: 20px; color: #a8d8ff;"><strong>Remember:</strong> Astrology provides guidance, but every relationship is unique. Trust your intuition and communicate openly.</p>
        </div>
    `;
    resultBox.classList.add('show');
});

// Mercury Retrograde Tracker
function updateMercuryStatus() {
    const statusText = document.getElementById('mercury-status-text');
    const today = new Date();
    const currentMonth = today.getMonth() + 1;
    const currentDay = today.getDate();
    
    // Simulated Mercury Retrograde periods (these would be actual dates in a real app)
    const retrogradePeriods = [
        { start: { month: 1, day: 1 }, end: { month: 1, day: 20 } },
        { start: { month: 5, day: 1 }, end: { month: 5, day: 25 } },
        { start: { month: 9, day: 1 }, end: { month: 9, day: 23 } }
    ];
    
    let isRetrograde = false;
    let nextRetrograde = null;
    
    for (let period of retrogradePeriods) {
        if ((currentMonth === period.start.month && currentDay >= period.start.day) ||
            (currentMonth === period.end.month && currentDay <= period.end.day)) {
            isRetrograde = true;
            break;
        }
    }
    
    if (isRetrograde) {
        statusText.innerHTML = '<span style="color: #ff6b6b;">⚠️ Mercury is Currently Retrograde</span><br><small>Be extra careful with communication and technology</small>';
    } else {
        statusText.innerHTML = '<span style="color: #4ade80;">✓ Mercury is Direct</span><br><small>Good time for new beginnings and important decisions</small>';
    }
}

updateMercuryStatus();

// Data Visualization Charts
function drawMonetizationChart() {
    const canvas = document.getElementById('monetization-chart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 120;
    
    const data = [
        { label: 'Freemium', value: 45, color: '#1e3a8a' },
        { label: 'Subscription', value: 35, color: '#4a5568' },
        { label: 'Pay-Per-Consultation', value: 12, color: '#718096' },
        { label: 'In-App Purchases', value: 5, color: '#a0aec0' },
        { label: 'Advertising', value: 2, color: '#cbd5e0' },
        { label: 'Merchandise/E-commerce', value: 1, color: '#e2e8f0' }
    ];
    
    let currentAngle = -Math.PI / 2;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    data.forEach((item, index) => {
        const sliceAngle = (item.value / 100) * 2 * Math.PI;
        
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fillStyle = item.color;
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Label
        const labelAngle = currentAngle + sliceAngle / 2;
        const labelX = centerX + (radius + 30) * Math.cos(labelAngle);
        const labelY = centerY + (radius + 30) * Math.sin(labelAngle);
        
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${item.value}%`, labelX, labelY - 10);
        ctx.font = '10px Arial';
        ctx.fillText(item.label, labelX, labelY + 10);
        
        currentAngle += sliceAngle;
    });
}

function drawEngagementChart() {
    const canvas = document.getElementById('engagement-chart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const margin = { top: 40, right: 40, bottom: 60, left: 120 };
    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;
    
    const data = [
        { label: 'Relationship advice', value: 80 },
        { label: 'Daily guidance', value: 70 },
        { label: 'Fun/Entertainment', value: 67 },
        { label: 'Self-understanding', value: 58 },
        { label: 'Blame Mercury Retrograde', value: 55 },
        { label: 'Spiritual growth', value: 52 },
        { label: 'Career decisions', value: 45 },
        { label: 'Friend connections', value: 42 },
        { label: 'Avoid certain signs', value: 15 },
        { label: 'Major life decisions', value: 12 }
    ];
    
    ctx.clearRect(0, 0, width, height);
    
    const maxValue = 100;
    const barHeight = chartHeight / data.length;
    const colors = ['#1e3a8a', '#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe', '#e0e7ff', '#f3f4f6', '#f9fafb'];
    
    // Draw bars
    data.forEach((item, index) => {
        const barWidth = (item.value / maxValue) * chartWidth;
        const x = margin.left;
        const y = margin.top + index * barHeight;
        
        // Bar
        ctx.fillStyle = colors[index];
        ctx.fillRect(x, y, barWidth, barHeight - 5);
        
        // Label
        ctx.fillStyle = '#ffffff';
        ctx.font = '12px Arial';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.label, x - 10, y + (barHeight - 5) / 2);
        
        // Value
        ctx.textAlign = 'left';
        ctx.fillText(`${item.value}%`, x + barWidth + 10, y + (barHeight - 5) / 2);
    });
    
    // Title
    ctx.fillStyle = '#a8d8ff';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Why do users return to astrology apps?', width / 2, 25);
}

// Initialize charts when insights tab is active
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.getAttribute('data-tab');
        if (tabName === 'insights') {
            setTimeout(() => {
                drawMonetizationChart();
                drawEngagementChart();
            }, 100);
        }
    });
});

// Draw charts on initial load if insights tab is active
if (document.getElementById('insights')?.classList.contains('active')) {
    setTimeout(() => {
        drawMonetizationChart();
        drawEngagementChart();
    }, 500);
}

// Add sparkle effect on zodiac card hover
document.querySelectorAll('.zodiac-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        createSparkles(this);
    });
});

function createSparkles(element) {
    for (let i = 0; i < 5; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'absolute';
        sparkle.style.width = '4px';
        sparkle.style.height = '4px';
        sparkle.style.background = '#a8d8ff';
        sparkle.style.borderRadius = '50%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.boxShadow = '0 0 6px #a8d8ff';
        
        const rect = element.getBoundingClientRect();
        const x = Math.random() * rect.width;
        const y = Math.random() * rect.height;
        
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        element.style.position = 'relative';
        element.appendChild(sparkle);
        
        sparkle.animate([
            { opacity: 0, transform: 'scale(0) translate(0, 0)' },
            { opacity: 1, transform: 'scale(1) translate(' + (Math.random() * 40 - 20) + 'px, ' + (Math.random() * 40 - 20) + 'px)' },
            { opacity: 0, transform: 'scale(0) translate(' + (Math.random() * 60 - 30) + 'px, ' + (Math.random() * 60 - 30) + 'px)' }
        ], {
            duration: 1000,
            easing: 'ease-out'
        }).onfinish = () => sparkle.remove();
    }
}

// Add ripple effect to buttons
document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

