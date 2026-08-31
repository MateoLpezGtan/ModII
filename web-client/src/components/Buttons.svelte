<script>
  let { key, text, color } = $props();

  let active = $state(false);
  let timeout;

  async function sendMessage() {
    const response = await fetch("http://localhost:3000/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        to: "573150022050",
        message: text
      })
    });

    if (!response.ok) {
      throw new Error(`Error enviando mensaje: ${response.status}`);
    }
  }

  async function trigger() {
    clearTimeout(timeout);
    active = false;

    await sendMessage();
  }

  function handleKeyPress() {
    if (active) {
      trigger();
      return;
    }

    active = true;

    timeout = setTimeout(() => {
      active = false;
    }, 3000);
  }

  $effect(() => {
    function handleKeydown(event) {
      if (event.key === key) handleKeyPress();
    }

    window.addEventListener("keydown", handleKeydown);

    return () => {
      window.removeEventListener("keydown", handleKeydown);
      clearTimeout(timeout);
    };
  });
</script>

<button
  class="word-button"
  class:active
  style:--button-color={`var(--color${color})`}
  style:--button-dark-color={`var(--dark-color${color})`}
  onclick={trigger}
>
  <span class="key">{key}</span>
  <span class="text">{text}</span>
</button>

<style>
  .word-button {
    position: relative;

    width: 100%;
    aspect-ratio: 1 / 1;
    max-height: 180px;

    color: var(--foreground);

    padding: 12px;
    margin: 4px;

    background: var(--button-color);
    border: 1px solid var(--foreground);
    border-radius: 8px;

    cursor: pointer;

    transform: scale(0.95);

    transition:
      background-color 0.2s ease,
      color 0.2s ease,
      transform 0.2s ease,
      box-shadow 0.2s ease;
  }

  .key {
    position: absolute;
    top: 10px;
    left: 10px;

    font-size: 16px;
  }

  .text {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 100%;
    height: 100%;

    font-size: 30px;
    text-align: center;

    transition: transform 0.2s ease;
  }

  .word-button:hover,
  .word-button:focus-visible,
  .word-button.active {
    background: var(--button-dark-color);
    color: var(--background);

    transform: scale(1);

    outline: 3px solid var(--button-color);
    outline-offset: 3px;

    box-shadow: 0 6px 16px rgb(0 0 0 / 20%);
  }

  .word-button:hover .text,
  .word-button:focus-visible .text,
  .word-button.active .text {
    transform: scale(1.05);
  }
</style>
