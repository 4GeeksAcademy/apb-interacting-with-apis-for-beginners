async function solve(baseUrl) {
  const postResponse = await fetch(`${baseUrl}/items`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: "Verify after create"
    })
  });

  const postData = await postResponse.json();
  const id = postData.data.item.id;

  const getResponse = await fetch(`${baseUrl}/items/${id}`);

  const getData = await getResponse.json();

  return getData.data.item.title;
}

module.exports = solve;