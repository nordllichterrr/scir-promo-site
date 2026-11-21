// ========================================
// 1. COMPONENT SEARCH
// ========================================

const search = document.getElementById('componentSearch');

search.addEventListener('input', (event) => {
  const query = event.target.value.toLowerCase().trim();

  document.querySelectorAll('[data-component]').forEach((component) => {
    const name = component.dataset.component.toLowerCase();
    component.style.display = name.includes(query) ? '' : 'none';
  });
});


// ========================================
// 2. COPY COMPONENT HTML
// ========================================

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();

      const success = document.execCommand('copy');
      textarea.remove();

      if (!success) throw new Error('Copy failed');
    }

    return true;
  } catch (error) {
    console.error('Не удалось скопировать код:', error);
    return false;
  }
}

document.querySelectorAll('[data-component]').forEach((card) => {
  const copyButton = document.createElement('button');

  copyButton.className = 'ds-copy-button';
  copyButton.textContent = 'Copy HTML';

  copyButton.addEventListener('click', async () => {
    const content = card.cloneNode(true);
    content.querySelectorAll('.ds-copy-button').forEach((button) => button.remove());

    const success = await copyText(content.innerHTML.trim());

    copyButton.textContent = success ? 'Copied!' : 'Copy failed';

    setTimeout(() => {
      copyButton.textContent = 'Copy HTML';
    }, 1500);
  });

  card.appendChild(copyButton);
});


// ========================================
// 3. INTERACTIVE COMPONENT PLAYGROUND
// ========================================

const playgroundSection = document.querySelector(
  '.ds-section:last-of-type'
);

playgroundSection.innerHTML = `
  <h2>Interactive Component Playground</h2>

  <div class="ds-card ds-playground">

    <div class="ds-form-field">
      <label for="buttonVariant">Button variant</label>
      <select id="buttonVariant" class="ds-input">
        <option value="primary">Primary</option>
        <option value="secondary">Secondary</option>
      </select>
    </div>

    <div class="ds-form-field">
      <label for="buttonState">Button state</label>
      <select id="buttonState" class="ds-input">
        <option value="default">Default</option>
        <option value="disabled">Disabled</option>
      </select>
    </div>

    <div class="ds-form-field">
      <label for="badgeVariant">Badge variant</label>
      <select id="badgeVariant" class="ds-input">
        <option value="active">Active</option>
        <option value="draft">Draft</option>
        <option value="completed">Completed</option>
      </select>
    </div>

    <div class="ds-form-field">
      <label for="inputState">Input state</label>
      <select id="inputState" class="ds-input">
        <option value="default">Default</option>
        <option value="disabled">Disabled</option>
      </select>
    </div>

    <div class="ds-playground-preview">
      <h3>Live Preview</h3>

      <button id="previewButton" class="ds-button">
        Example Button
      </button>

      <span id="previewBadge" class="ds-badge">
        Active
      </span>

      <input
        id="previewInput"
        class="ds-input"
        placeholder="Example input"
      >
    </div>

    <p class="ds-muted" id="playgroundDescription">
      Изменяйте параметры, чтобы посмотреть варианты компонентов.
    </p>
  </div>
`;

const buttonVariant = document.getElementById('buttonVariant');
const buttonState = document.getElementById('buttonState');
const badgeVariant = document.getElementById('badgeVariant');
const inputState = document.getElementById('inputState');

const previewButton = document.getElementById('previewButton');
const previewBadge = document.getElementById('previewBadge');
const previewInput = document.getElementById('previewInput');

function updatePlayground() {
  previewButton.className = buttonVariant.value === 'secondary'
    ? 'ds-button secondary'
    : 'ds-button';

  previewButton.disabled = buttonState.value === 'disabled';

  previewBadge.textContent =
    badgeVariant.value.charAt(0).toUpperCase() +
    badgeVariant.value.slice(1);

  const badgeColors = {
    active: 'var(--color-primary)',
    draft: 'var(--color-secondary)',
    completed: 'var(--color-success)'
  };

  previewBadge.style.color = badgeColors[badgeVariant.value];

  previewInput.disabled = inputState.value === 'disabled';

  document.getElementById('playgroundDescription').textContent =
    'Button: ' + buttonVariant.value +
    ' / ' + buttonState.value +
    ' | Badge: ' + badgeVariant.value +
    ' | Input: ' + inputState.value;
}

[
  buttonVariant,
  buttonState,
  badgeVariant,
  inputState
].forEach((control) => {
  control.addEventListener('change', updatePlayground);
});

updatePlayground();
