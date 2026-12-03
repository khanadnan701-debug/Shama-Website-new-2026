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
  echo "::error::ImageMagick required for Shezan photos."
  exit 1
fi
prepare() {
  local stem="$1" width="$2" height="$3" y="$4" outline="$5"
  local src="$dir/$stem.webp" out="$dir/$stem-light.webp" dims="$width"x"$height"
  local actual
  actual="$("${im[@]}" "$src" -format '%wx%h' info:)"
  [[ "$actual" == "$dims" ]] || { echo "::error::Unexpected dimensions $stem: $actual"; exit 1; }
  # Keep the original bottle or carton and all printed packaging. Cream lighting
  # is strongest in the upper scene, with natural fruit colour retained below.
  "${im[@]}" -size "$dims" gradient:black-white -level '34%,92%' -evaluate multiply 0.72 \
    -fill white -draw "polygon $outline" -blur 0x3 "$tmp/mask.png"
  "${im[@]}" "$src" -gamma 1.30 -fill '#fff2e3' -colorize 55 "$tmp/light.png"
  "${im[@]}" "$tmp/light.png" "$src" "$tmp/mask.png" -compose over -composite \
    -crop "${width}x${width}+0+${y}" +repage -resize 500x500 -strip -quality 88 "$out"
  [[ "$("${im[@]}" "$out" -format '%wx%h' info:)" == "500x500" ]]
  [[ "$(wc -c < "$out")" -gt 5000 ]]
  echo "Prepared $stem-light.webp (500x500, $(wc -c < "$out") bytes)"
}
prepare 'shezan-chausna-mango-juice-drink-225ml-bottle' 1211 1299 0 '515,31 680,30 680,75 673,90 684,129 677,147 681,225 688,385 695,447 712,482 742,530 763,578 770,623 766,1072 773,1114 767,1154 749,1174 439,1178 423,1159 417,1118 424,1067 425,620 433,576 450,533 481,485 501,445 509,387 516,229 520,147 511,127 521,89 516,76'
prepare 'shezan-happy-farms-mango-juice-drink-1l-tetra' 1211 1299 32 '512,87 698,87 774,243 762,263 780,480 782,817 773,1110 769,1138 445,1138 432,1080 429,816 431,483 442,264 438,243'
prepare 'shezan-mango-juice-drink-225ml-bottle' 1211 1299 0 '526,48 681,48 681,82 673,85 682,117 675,147 679,205 685,346 688,416 700,458 725,486 744,526 757,569 764,610 758,1085 756,1133 736,1156 472,1158 452,1140 448,1086 449,615 445,569 455,530 474,487 499,460 514,413 520,346 525,205 532,146 524,125 529,85'
prepare 'shezan-lychee-juice-drink-225ml-bottle' 1212 1298 0 '522,39 680,39 682,73 674,80 684,100 677,138 679,202 685,345 690,388 706,429 729,468 749,513 758,551 757,1070 761,1104 752,1141 729,1163 458,1165 439,1146 432,1110 435,1060 434,552 442,510 462,467 485,427 503,387 511,345 520,202 523,137 519,102 526,80'
prepare 'shezan-mango-juice-drink-1l-tetra' 1211 1299 35 '552,99 677,97 700,104 819,255 807,275 808,286 798,567 798,1058 813,1095 679,1143 655,1147 425,1100 442,1013 436,576 424,287 420,262 492,180 496,147 528,118'
prepare 'shezan-mango-juice-drink-250ml-tetra' 1211 1299 44 '300,115 333,101 358,94 882,90 897,105 898,371 904,1040 360,1104 301,1021'
prepare 'shezan-apple-juice-drink-1l-tetra' 1212 1298 0 '492,61 549,60 578,47 622,44 651,61 691,60 706,65 756,206 766,243 766,630 766,1157 431,1157 422,1104 421,617 425,240 435,206'
prepare 'shezan-fruit-punch-juice-drink-1l-tetra' 1212 1298 14 '502,76 548,76 578,63 630,63 663,77 694,77 764,224 770,261 770,1049 760,1138 748,1157 453,1156 437,1142 430,1080 432,540 438,247 444,222'
prepare 'shezan-fruit-punch-juice-drink-250ml-tetra' 1212 1298 43 '354,158 381,153 823,147 853,157 875,170 875,1067 861,1074 389,1087 352,1050'
