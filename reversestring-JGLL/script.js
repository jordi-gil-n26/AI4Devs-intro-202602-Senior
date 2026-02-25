const input = document.getElementById('input');
const output = document.getElementById('output');
const charCount = document.getElementById('charCount');
const arrow = document.getElementById('arrow');
const toast = document.getElementById('toast');

function reverseString(str) {
    return [...str].reverse().join('');
}

function update() {
    const text = input.value;
    charCount.textContent = text.length;

    if (text.length === 0) {
        output.textContent = 'Reversed text will appear here';
        output.classList.add('empty');
        arrow.classList.remove('spin');
    } else {
        output.textContent = reverseString(text);
        output.classList.remove('empty');
        arrow.classList.add('spin');
    }
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('show'), 1800);
}

input.addEventListener('input', update);

document.getElementById('clearBtn').addEventListener('click', () => {
    input.value = '';
    update();
    input.focus();
});

document.getElementById('pasteBtn').addEventListener('click', async () => {
    try {
        const text = await navigator.clipboard.readText();
        input.value = text;
        update();
        input.focus();
        showToast('Pasted from clipboard');
    } catch {
        showToast('Could not access clipboard');
    }
});

document.getElementById('copyBtn').addEventListener('click', async () => {
    const text = output.textContent;
    if (output.classList.contains('empty')) {
        showToast('Nothing to copy');
        return;
    }
    try {
        await navigator.clipboard.writeText(text);
        showToast('Copied to clipboard');
    } catch {
        showToast('Could not copy');
    }
});
