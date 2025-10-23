// Paso 2: Selección de elementos (con tipos)
const input = document.querySelector<HTMLInputElement>("#pokemonName")!;
const searchBtn = document.querySelector<HTMLButtonElement>("#searchBtn")!;
const result = document.querySelector<HTMLElement>("#result")!;

// Paso 3: Creación dinámica de un mensaje
const message = document.createElement("p");
message.textContent = "Welcome to the Pokédex DOM";
message.style.color = "purple";
message.style.fontWeight = "bold";
message.style.textAlign = "center";
document.getElementsByClassName("finder-container")[0].appendChild(message);

// Paso 4: Manejo de eventos (focus/blur)
input.addEventListener("focus", () => {
  input.style.border = "2px solid purple";
  message.textContent = "Start searching for your Pokémon!";
});

input.addEventListener("blur", () => {
  input.style.border = "";
  message.textContent = "Welcome to the Pokédex DOM";
});

// Paso 5: Consumiendo datos con Fetch API (PokéAPI)
async function searchPokemon(name: string) {
  // indicador de carga
  result.classList.add("loading");
  result.innerHTML = "";

  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
    if (!res.ok) throw new Error("Pokémon not found");

    const data = await res.json();

    // Aplicamos estilos de tarjeta
    result.classList.add("pokemon-card");

    // HTML simple (como en la guía): nombre, sprite, altura y peso
    result.innerHTML = `
      <div class="pokemon-header">
        <h2 class="pokemon-name">${data.name.toUpperCase()}</h2>
        <span class="pokemon-id">#${data.id}</span>
      </div>

      <div class="sprites-container">
        <div class="sprite-box">
          <img src="${data.sprites.front_default}" alt="${data.name}" />
        </div>
        <div class="sprite-box">
          <img src="${data.sprites.back_default}" alt="${data.name}" />
        </div>
      </div>

      <p><span class="pokemon-details-key">Altura:</span> 
         <span class="pokemon-details-value">${data.height}</span></p>
      <p><span class="pokemon-details-key">Peso:</span> 
         <span class="pokemon-details-value">${data.weight}</span></p>
    `;
  } catch (error) {
    result.innerHTML = `<p style="color:red;">❌ No se encontró el Pokémon</p>`;
  } finally {
    result.classList.remove("loading");
  }
}

// Paso 2 (básico): click muestra mensaje y llama a fetch si hay texto
searchBtn.addEventListener("click", () => {
  const name = input.value.trim();
  result.textContent = `Searching for ${input.value}...`;
  if (name !== "") searchPokemon(name);
});

// Paso 6: Estilos dinámicos con eventos sobre el área de resultado
result.addEventListener("mouseover", () => {
  result.style.backgroundColor = "rgba(10, 10, 26, 0.7)";
});

result.addEventListener("mouseout", () => {
  result.style.backgroundColor = "transparent";
});

