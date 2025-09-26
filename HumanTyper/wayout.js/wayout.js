// Consolidated typing demo. Types a longer paragraph over a set totalTime
const textToType = `I use my First Amendment rights at school by sharing my thoughts in class, writing about issues that matter to me, and being able to express myself through what I read or create. I don’t always feel fully limited, but there are boundaries. For instance, schools don’t allow speech that is offensive, harmful, or disruptive, and sometimes rules about dress codes or what we post on social media can feel restrictive. Still, I see why those rules are in place, because they help protect a learning environment where everyone feels safe. Even though my freedoms at school aren’t unlimited, I think they teach me how to balance my rights with responsibility toward others.`;

// Total time to type the whole text (milliseconds) — increased to 3 minutes
const totalTime = 180000; // 3 minutes
const delayPerChar = Math.max(10, totalTime / Math.max(1, textToType.length));

let textBox = null;
let index = 0;

function typeNextCharacter() {
    if (!textBox) return; // safety

    if (index < textToType.length) {
        // Random thinking pause (3% chance) — occasional longer pause
        if (Math.random() < 0.03) {
            const pauseTime = Math.random() * 3000 + 1000; // 1-4 seconds
            setTimeout(typeNextCharacter, pauseTime);
            return;
        }

        // Optional typo effect (5% chance)
        if (Math.random() < 0.05 && textToType[index] !== " ") {
            const typo = textToType[index + 1] || textToType[index];
            textBox.value += typo;
            const jitter = (Math.random() * 0.5 + 0.75);
            setTimeout(() => {
                // remove typo and write the correct char
                textBox.value = textBox.value.slice(0, -1);
                textBox.value += textToType[index];
                index++;
                // After correcting typo, continue with regular timing
                setTimeout(typeNextCharacter, delayPerChar * jitter);
            }, delayPerChar * jitter);
        } else {
            const ch = textToType[index];
            textBox.value += ch;
            index++;

            // Base jitter for human-like timing
            let jitter = (Math.random() * 0.5 + 0.75);

            // Add punctuation-aware pause multipliers
            // Longer pause after end-of-sentence punctuation
            if (ch === '.' || ch === '!' || ch === '?') {
                jitter *= 3.5; // longer pause at sentence end
            } else if (ch === ',') {
                jitter *= 1.8; // short pause at comma
            } else if (ch === ';' || ch === ':') {
                jitter *= 2.0;
            }

            // Small chance for an irregular longer pause (thinking)
            if (Math.random() < 0.02) {
                const longPause = Math.random() * 4000 + 2000; // 2-6s
                setTimeout(typeNextCharacter, longPause);
            } else {
                setTimeout(typeNextCharacter, delayPerChar * jitter);
            }
        }
    } else {
        // finished typing
        textBox.readOnly = false;
    }
}

function startTyping() {
    textBox = document.getElementById('typer');
    if (!textBox) return;
    textBox.value = '';
    textBox.readOnly = true;
    index = 0;
    // small delay before starting for nicer UX
    setTimeout(typeNextCharacter, 150);
}

// Start when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startTyping);
} else {
    startTyping();
}
