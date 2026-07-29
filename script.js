(() => {
  'use strict';

  const correctAnswers = new Set(['a', 'b']);
  const maxSelections = 2;
  const checkboxes = [...document.querySelectorAll('.choice-panel input[type="checkbox"]')];
  const markers = [...document.querySelectorAll('.marker')];
  const counter = document.getElementById('selection-counter');
  const feedback = document.getElementById('feedback');
  const checkButton = document.getElementById('check-answer');
  const resetButton = document.getElementById('reset');

  function selectedValues() {
    return new Set(checkboxes.filter((box) => box.checked).map((box) => box.value));
  }

  function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = `feedback ${type}`;
    feedback.hidden = false;
    feedback.focus();
  }

  function updateUI({ announceLimit = false } = {}) {
    const selected = selectedValues();

    markers.forEach((marker) => {
      marker.setAttribute('aria-pressed', String(selected.has(marker.dataset.choice)));
    });

    document.querySelectorAll('.choice-card').forEach((card) => {
      const input = card.querySelector('input');
      card.classList.toggle('selected', input.checked);
    });

    counter.textContent = `${selected.size} of ${maxSelections} selected`;

    checkboxes.forEach((box) => {
      box.disabled = !box.checked && selected.size >= maxSelections;
    });

    markers.forEach((marker) => {
      const isSelected = selected.has(marker.dataset.choice);
      marker.disabled = !isSelected && selected.size >= maxSelections;
    });

    if (announceLimit) {
      showFeedback('You can select two areas. Deselect one before choosing another.', 'neutral');
    } else if (!feedback.hidden) {
      feedback.hidden = true;
    }
  }

  function toggleChoice(value) {
    const box = checkboxes.find((item) => item.value === value);
    if (!box) return;

    const selected = selectedValues();
    if (!box.checked && selected.size >= maxSelections) {
      updateUI({ announceLimit: true });
      return;
    }

    box.checked = !box.checked;
    updateUI();
  }

  markers.forEach((marker) => {
    marker.addEventListener('click', () => toggleChoice(marker.dataset.choice));
  });

  checkboxes.forEach((box) => {
    box.addEventListener('change', () => updateUI());
  });

  checkButton.addEventListener('click', () => {
    const selected = selectedValues();

    if (selected.size < maxSelections) {
      showFeedback(`Select ${maxSelections - selected.size} more area${selected.size === 1 ? '' : 's'} before checking your answer.`, 'neutral');
      return;
    }

    const isCorrect = selected.size === correctAnswers.size && [...selected].every((value) => correctAnswers.has(value));

    if (isCorrect) {
      showFeedback('Correct! Areas A and B both show bindweed. Notice the twining growth and arrowhead-shaped leaves.', 'correct');
    } else if (selected.has('c')) {
      showFeedback('Not quite. Area C shows sweet peas. Look again for the two leafy vines on the left side of the photo.', 'incorrect');
    } else {
      showFeedback('Not quite. Compare the leaves and look for vines wrapping around the fence.', 'incorrect');
    }
  });

  resetButton.addEventListener('click', () => {
    checkboxes.forEach((box) => {
      box.checked = false;
      box.disabled = false;
    });
    markers.forEach((marker) => { marker.disabled = false; });
    feedback.hidden = true;
    updateUI();
    document.getElementById('choice-a').focus();
  });

  updateUI();
})();
