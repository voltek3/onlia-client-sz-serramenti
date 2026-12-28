set -e
mkdir -p finalqa
export CHROME_PATH=/usr/bin/chromium
for profile in mobile desktop;do
 args=()
 if [ "$profile" = desktop ];then args=(--preset=desktop);fi
 for i in 1 2 3;do
 npx --yes lighthouse@13.9.1 http://localhost:3021/ "${args[@]}" --chrome-flags="--no-sandbox --headless --disable-dev-shm-usage" --quiet --only-categories=performance --output=json --output-path="$PWD/finalqa/$profile$i.json"
 done
done
