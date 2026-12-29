async function solve(baseUrl) {
  await fetch(`${baseUrl}/items/2`, {
    method: "DELETE"
  });

  const response = await fetch(`${baseUrl}/items/2`);

  const data = await response.json();

  return data.error;
}

module.exports = solve;