async function loadData(url) {
  const state = { data: [], isLoading: true, error: null };

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    const json = await res.json();
    state.data = Array.isArray(json) ? json : [json];
  } catch (e) {
    state.error = e instanceof Error ? e : new Error(String(e));
  } finally {
    state.isLoading = false;
  }

  return state;
}

module.exports = { loadData };
