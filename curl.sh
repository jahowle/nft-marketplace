curl --request POST \
  --url https://api.circle.com/v1/w3s/compliance/screening/addresses \
  --header 'Content-Type: application/json' \
  --header 'authorization: Bearer TEST_API_KEY:02bba09b15c902dc5941d4af9640ce6e:6e778489527e942853e10c821dca3665' \
  --data '
{
  "idempotencyKey": "477431fd-1122-43b1-9f87-42b3dd906ee5",
  "address": "0x3c44cdddb6a900fa2b585dd299e03d12fa4293bc",
  "chain": "ETH-SEPOLIA"
}
'