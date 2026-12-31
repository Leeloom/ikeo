// Enregistre la progression du joueur (niveau et informations trouvées)
export function updateGame(data) {
  return fetch('/games/update', {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
    },
    body: JSON.stringify(data)
  }).then(response => response.json())
}
