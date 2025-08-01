async function authorization() {
  const response = await fetch('http://20.244.56.144/evaluation-service/auth', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      "email": "yannaphanisrinathreddy@gmail.com",
      "name": "Yanna Phani Srinath Reddy",
      "rollNo": "22BQ1A05O1",
      "accesscode": "PnVBFV",
      "clientID": "4957c95a-3a7e-4a8a-9c20-fd951453c3f5",
      "clientSecret": "SnkArFCaEuWnryGJ"
    })
  });

  const data = await response.json();
  console.log(data);
  
}

authorization();