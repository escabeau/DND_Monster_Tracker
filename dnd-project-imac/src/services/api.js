export async function fetchMonsters(url = 'https://api.open5e.com/v1/monsters/?limit=50') {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Erreur API :", error);
    return { results: [], next: null };
  }
}