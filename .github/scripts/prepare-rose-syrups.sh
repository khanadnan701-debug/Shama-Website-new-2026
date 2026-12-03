#!/usr/bin/env bash
set -euo pipefail

root="${1:-dist}"
dir="$root/assets/beverages"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
if command -v magick >/dev/null 2>&1; then
  im=(magick)
elif command -v convert >/dev/null 2>&1; then
  im=(convert)
else
  echo "::error::ImageMagick is required to prepare the two rose syrup photos."
  exit 1
fi

prepare() {
  local stem="$1" dimensions="$2" crop="$3" mask="$4"
  local src="$dir/$stem.webp" out="$dir/$stem-light.webp"
  local actual
  actual="$("${im[@]}" "$src" -format '%wx%h' info:)"
  if [[ "$actual" != "$dimensions" ]]; then
    echo "::error::Unexpected source dimensions for $stem: $actual (expected $dimensions)"
    exit 1
  fi
  # Brighten the scene only. A feathered foreground mask restores the original
  # bottle and its printed label, so no packaging artwork is regenerated.
  "${im[@]}" -size "$dimensions" xc:black -fill white -draw "$mask" -blur 0x3 "$tmp/mask.png"
  "${im[@]}" "$src" -gamma 1.42 -fill '#fff1df' -colorize 35 "$tmp/light.png"
  "${im[@]}" "$tmp/light.png" "$src" "$tmp/mask.png" -compose over -composite \
    -crop "$crop" +repage -resize 500x500 -strip -quality 90 "$out"
  [[ "$("${im[@]}" "$out" -format '%wx%h' info:)" == "500x500" ]]
  [[ "$(wc -c < "$out")" -gt 5000 ]]
  echo "Prepared $stem-light.webp: 500x500, $(wc -c < "$out") bytes"
}

prepare 'rooh-afza-rose-syrup-800ml' '1212x1298' '1212x1212+0+0' \
  'polygon 545,22 674,22 675,163 668,181 665,251 675,265 690,341 705,420 719,492 733,550 745,609 757,636 754,1015 758,1077 750,1111 731,1147 481,1152 461,1119 453,1080 456,1016 457,639 466,614 480,551 493,491 507,419 522,340 538,265 548,250 551,181 541,163
   polygon 785,564 1100,565 1094,641 1078,749 1067,840 1040,900 998,927 975,946 980,985 1001,1035 1058,1070 1068,1092 1051,1113 819,1113 807,1096 818,1071 877,1033 900,986 902,948 877,929 830,899 807,837 798,749 789,641'

prepare 'tg-kiat-rose-syrup-750ml' '1388x1500' '1068x1068+160+216' \
  'polygon 647,286 752,286 755,345 746,357 750,390 765,454 784,515 805,581 823,646 832,704 832,1080 826,1113 809,1138 779,1154 614,1156 588,1136 572,1105 570,1080 570,704 579,646 598,581 618,515 638,454 650,390 650,357 644,346'
