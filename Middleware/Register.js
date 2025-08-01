async function register() {
  const response = await fetch('http://20.244.56.144/evaluation-service/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      "email": "yannaphanisrinathreddy@gmail.com",
      "name": "Yanna Phani Srinath Reddy",
      "mobileNo": "7013229247",
      "githubUsername": "phani2809",
      "rollNo": "22BQ1A05O1",
      "accesscode": "PnVBFV",
    })
  });

  const data = await response.json();
  console.log(data);
  
}

register();
