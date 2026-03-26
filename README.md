Choose `"Hello World Example"` and then `"workers"` and then `"JavaScript"` after running the npm create command

```
npm create cloudflare@latest test-auth
cd test-auth
```

```
npx wrangler login
```

```
npx wrangler deploy
```

```
curl -X POST https://testing.shubhashish147.workers.dev \
  -H "Content-Type: application/json" \
  -d '{
    "password": "my-secret-password",
    "salt": "production-salt",
    "pepper": "AlphaOne_Secret_99!",
    "iterations": 100000
  }'
```


<img width="1918" height="968" alt="image" src="https://github.com/user-attachments/assets/985128e2-c7fb-4820-ae09-fbbfc3ac52a0" />
