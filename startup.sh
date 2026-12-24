<<<<<<< HEAD
#!/bin/sh
set -e
if curl -sf -o /dev/null --max-time 1 http://127.0.0.1:8080/; then
  exit 0
fi
cd /workspace
npm run dev >/tmp/fynivix-dev.log 2>&1 &
=======
#!/bin/sh
set -e
if curl -sf -o /dev/null --max-time 1 http://127.0.0.1:8080/; then
  exit 0
fi
cd /workspace
npm run dev >/tmp/fynivix-dev.log 2>&1 &
>>>>>>> ecabb22d808703606ff1468d9126fcb2549ccdc1
