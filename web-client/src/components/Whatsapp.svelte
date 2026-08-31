<script>
  import Button from "./Button.svelte";

  let phone = $state("573150022050");

  const buttons = [
    { key: "1", text: "Tengo hambre", color: "3" },
    { key: "2", text: "Tengo sed", color: "4" },
    { key: "3", text: "Tengo que ir al baño", color: "3" },
    { key: "4", text: "Tengo dolor", color: "7" },
    { key: "5", text: "EMERGENCIA", color: "1" },
    { key: "6", text: "Es hora de mi medicamento", color: "7" },
    { key: "7", text: "Quiero descansar", color: "2" },
    { key: "8", text: "Tengo frío o calor", color: "5" },
    { key: "9", text: "Necesito hablar contigo", color: "6" }
  ];
</script>

<div class="container">
  <form class="phone-form" onsubmit={(event) => event.preventDefault()}>
    <label for="phone">Número de teléfono</label>

    <input
      id="phone"
      type="tel"
      bind:value={phone}
      placeholder="573150022050"
    />
  </form>

  <div class="buttons">
    {#each buttons as button}
      <Button
        key={button.key}
        text={button.text}
        color={button.color}
        {phone}
      />
    {/each}
  </div>
</div>

<style>
  .container {
    position: relative;
  }

  .phone-form {
    position: fixed;
    top: 20px;
    right: 20px;

    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .phone-form input {
    padding: 8px 10px;

    border: 1px solid var(--foreground);
    border-radius: 6px;

    background: var(--background);
    color: var(--foreground);
  }

  .buttons {
    display: grid;
    grid-template-columns: repeat(3, 2fr);
    gap: 8px;
  }
</style>
