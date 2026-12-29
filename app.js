document.getElementById('enquiry').addEventListener('submit', function (event) {
  event.preventDefault();
  var data = Object.fromEntries(new FormData(event.target).entries());
  var score = 15 + (data.phone ? 20 : 0) + (data.message ? 10 : 0);
  var tier = score >= 40 ? 'hot' : 'warm';
  document.getElementById('result').innerHTML =
    '<strong>Enquiry received.</strong> Lead tier: ' + tier + ' (' + score + '/100).' +
    '<br>Next: instant SMS confirmation, then email and SMS follow-up until the call is booked.' +
    '<br>In production this posts to a GoHighLevel, HubSpot, n8n or Make webhook.';
});
