// HQ staff coding tests. level 1 = 하 (서다은), 2 = 중 (백승호), 3 = 상 (차미경).
// (Java). One short problem per topic; a test only uses topics you've finished
// (`needs` = the stage that must be done). Korean and English side by side via t('한국어', 'English').
import { tr as t } from '../../i18n.js';

const main = (body) => `public class Main {
    public static void main(String[] args) {
${body
    .split('\n')
    .map((l) => (l ? '        ' + l : l))
    .join('\n')}
    }
}`;
export const HQ_TESTS = [
    // ───── 하 (서다은) / 중 (백승호): see `level` ─────
    {
        id: 'hq-volume',
        needs: 'receiving',
        level: 1,
        title: t('박스 부피 구하기', 'Box volume'),
        prompt: t(
            '박스 가로 30, 세로 20, 높이 10 (cm) 이에요. 변수 세 개를 만들고 부피를 찍어 주세요.',
            'A box is 30 wide, 20 deep and 10 high (cm). Make three variables and print the volume.',
        ),
        starter: main(
            t(
                '// 1) 가로·세로·높이 변수 세 개 만들기\n\n// 2) 세 값을 곱한 부피를 찍기\n',
                '// 1) Make three variables: width, depth, height\n\n// 2) Print the volume (the three multiplied)\n',
            ),
        ),
        expected: t('부피: 6000', 'Volume: 6000'),
        hints: [
            t('부피 = 가로 × 세로 × 높이', 'Volume = width × depth × height'),
            t('System.out.println("부피: " + (w * d * h));', 'System.out.println("Volume: " + (w * d * h));'),
        ],
        solution: main(
            `int w = 30;\nint d = 20;\nint h = 10;\nSystem.out.println("${t('부피: ', 'Volume: ')}" + (w * d * h));`,
        ),
    },
    {
        id: 'hq-bundle',
        needs: 'printing',
        level: 1,
        title: t('묶음 포장 계산', 'Bundle math'),
        prompt: t(
            '상품 47개를 6개씩 묶어요. 묶음 수와 남는 개수를 찍어 주세요.',
            '47 items are bundled in sixes. Print the number of bundles and how many are left over.',
        ),
        starter: main(
            t(
                'int items = 47;\n\n// 1) 6개씩 묶은 묶음 수(몫) 찍기\n\n// 2) 남는 개수(나머지) 찍기\n',
                'int items = 47;\n\n// 1) Print the bundles of six (whole part)\n\n// 2) Print how many are left (remainder)\n',
            ),
        ),
        expected: t('묶음: 7\n남음: 5', 'Bundles: 7\nLeft: 5'),
        hints: [t('몫은 /, 나머지는 % 예요.', 'Whole part with /, remainder with %.'), '47 / 6, 47 % 6'],
        solution: main(
            `int items = 47;\nSystem.out.println("${t('묶음: ', 'Bundles: ')}" + (items / 6));\nSystem.out.println("${t('남음: ', 'Left: ')}" + (items % 6));`,
        ),
    },
    {
        id: 'hq-grade',
        needs: 'picking',
        level: 1,
        title: t('검수 점수 등급', 'Inspection grade'),
        prompt: t(
            '검수 점수 <code>score</code> 가 82점이에요. 90 이상 "A", 80 이상 "B", 그 외 "C" 를 찍어 주세요.',
            'The inspection <code>score</code> is 82. Print "A" for 90 or more, "B" for 80 or more, otherwise "C".',
        ),
        starter: main(
            t(
                'int score = 82;\n\n// 1) 90 이상이면 "A"\n\n// 2) 아니고 80 이상이면 "B"\n\n// 3) 그 외는 "C"\n',
                'int score = 82;\n\n// 1) 90 or more: "A"\n\n// 2) Otherwise, 80 or more: "B"\n\n// 3) Anything else: "C"\n',
            ),
        ),
        expected: 'B',
        hints: [
            'if (score >= 90) … else if (score >= 80) … else …',
            t('위에서부터 처음 맞는 하나만 실행돼요.', 'Only the first match from the top runs.'),
        ],
        solution: main(
            'int score = 82;\nif (score >= 90) {\n    System.out.println("A");\n} else if (score >= 80) {\n    System.out.println("B");\n} else {\n    System.out.println("C");\n}',
        ),
    },
    {
        id: 'hq-loop',
        needs: 'packing',
        level: 2,
        title: t('3의 배수 합계', 'Sum of multiples of 3'),
        prompt: t(
            '1부터 10까지 중 3의 배수만 더해서 찍어 주세요.',
            'Add up only the multiples of 3 from 1 to 10 and print it.',
        ),
        starter: main(
            t(
                'int sum = 0;\n\n// 1) 1부터 10까지 도는 반복문 만들기\n\n// 2) 3의 배수면 합계에 더하기\n\n// 3) 다 돈 뒤 합계 찍기\n',
                'int sum = 0;\n\n// 1) Make a loop from 1 to 10\n\n// 2) If it is a multiple of 3, add it\n\n// 3) After the loop, print the sum\n',
            ),
        ),
        expected: t('합계: 18', 'Sum: 18'),
        hints: [
            t('i % 3 == 0 이면 3의 배수예요.', "If i % 3 == 0, it's a multiple of 3."),
            'for (int i = 1; i <= 10; i++) { if (i % 3 == 0) sum += i; }',
        ],
        solution: main(
            `int sum = 0;\nfor (int i = 1; i <= 10; i++) {\n    if (i % 3 == 0) sum += i;\n}\nSystem.out.println("${t('합계: ', 'Sum: ')}" + sum);`,
        ),
    },
    {
        id: 'hq-min',
        needs: 'shipping',
        level: 2,
        title: t('가장 가벼운 박스', 'Lightest box'),
        prompt: t(
            '박스 무게 <code>{5, 12, 8, 20, 3}</code> 중 가장 가벼운 무게를 찍어 주세요.',
            'Print the lightest weight among <code>{5, 12, 8, 20, 3}</code>.',
        ),
        starter: main(
            t(
                'int[] weights = {5, 12, 8, 20, 3};\nint min = weights[0];\n\n// 1) 반복문으로 weights 를 하나씩 보기\n\n// 2) 지금 최소보다 작으면 최소 바꾸기\n\n// 3) 다 돈 뒤 최소 찍기\n',
                'int[] weights = {5, 12, 8, 20, 3};\nint min = weights[0];\n\n// 1) Loop over weights one by one\n\n// 2) If smaller than min, replace min\n\n// 3) After the loop, print min\n',
            ),
        ),
        expected: t('최소: 3', 'Min: 3'),
        hints: [
            t(
                '첫 값을 최솟값으로 두고, 더 작은 값이 나오면 바꿔요.',
                'Start with the first as the min and replace it when a smaller one shows up.',
            ),
            'if (w < min) min = w;',
        ],
        solution: main(
            `int[] weights = {5, 12, 8, 20, 3};\nint min = weights[0];\nfor (int w : weights) {\n    if (w < min) min = w;\n}\nSystem.out.println("${t('최소: ', 'Min: ')}" + min);`,
        ),
    },
    {
        id: 'hq-reverse',
        needs: 'loading',
        level: 2,
        title: t('송장 코드 뒤집기', 'Reverse a code'),
        prompt: t(
            '문자열 <code>"cotudy"</code> 를 거꾸로 찍어 주세요.',
            'Print the string <code>"cotudy"</code> backwards.',
        ),
        starter: main(
            t(
                'String s = "cotudy";\nString r = "";\n\n// 1) 맨 뒤 글자부터 앞으로 도는 반복문 만들기\n\n// 2) 한 글자씩 r 뒤에 붙이기\n\n// 3) r 찍기\n',
                'String s = "cotudy";\nString r = "";\n\n// 1) Loop from the last letter to the first\n\n// 2) Add each letter to the end of r\n\n// 3) Print r\n',
            ),
        ),
        expected: 'ydutoc',
        hints: [
            t(
                '맨 끝 글자부터 charAt 으로 하나씩 이어 붙여요.',
                'Append characters one by one with charAt, starting from the end.',
            ),
            'for (int i = s.length() - 1; i >= 0; i--) r += s.charAt(i);',
        ],
        solution: main(
            'String s = "cotudy";\nString r = "";\nfor (int i = s.length() - 1; i >= 0; i--) {\n    r += s.charAt(i);\n}\nSystem.out.println(r);',
        ),
    },
    // ───── 상 (차미경) ─────
    {
        id: 'hq-labels',
        needs: 'packing',
        level: 3,
        title: t('박스 라벨 규칙', 'Box label rules'),
        prompt: t(
            '박스 1번부터 15번까지 한 줄씩 찍어 주세요. 3의 배수는 "포장", 5의 배수는 "검수", 둘 다면 "출고", 나머지는 번호를 찍어요.',
            'Print boxes 1 to 15, one per line. Multiples of 3 print "Pack", multiples of 5 print "Check", both print "Ship", and the rest print the number.',
        ),
        starter: main(
            t(
                '// 1) 1부터 15까지 도는 반복문 만들기\n\n// 2) 3과 5 둘 다의 배수면 "출고" (이걸 먼저)\n\n// 3) 3의 배수면 "포장", 5의 배수면 "검수"\n\n// 4) 나머지는 번호 찍기\n',
                '// 1) Make a loop from 1 to 15\n\n// 2) Multiple of both 3 and 5: ship (check first)\n\n// 3) Multiple of 3: pack, of 5: inspect\n\n// 4) Anything else: print the number\n',
            ),
        ),
        expected: t(
            '1\n2\n포장\n4\n검수\n포장\n7\n8\n포장\n검수\n11\n포장\n13\n14\n출고',
            '1\n2\nPack\n4\nCheck\nPack\n7\n8\nPack\nCheck\n11\nPack\n13\n14\nShip',
        ),
        hints: [
            t('둘 다(15의 배수)인 경우를 가장 먼저 확인해야 해요.', 'Check the "both" case (multiple of 15) first.'),
            'if (i % 15 == 0) … else if (i % 3 == 0) … else if (i % 5 == 0) … else …',
        ],
        solution: main(
            `for (int i = 1; i <= 15; i++) {\n    if (i % 15 == 0) System.out.println("${t('출고', 'Ship')}");\n    else if (i % 3 == 0) System.out.println("${t('포장', 'Pack')}");\n    else if (i % 5 == 0) System.out.println("${t('검수', 'Check')}");\n    else System.out.println(i);\n}`,
        ),
    },
    {
        id: 'hq-fee',
        needs: 'forklift',
        level: 3,
        title: t('무게별 배송비 메서드', 'Shipping fee by weight'),
        prompt: t(
            '<code>static int fee(int kg)</code> 메서드를 만들어 주세요. 5kg 이하 3000원, 20kg 이하 5000원, 그보다 무거우면 5000원에 20kg 넘는 1kg 마다 100원을 더해요. fee(3), fee(12), fee(30) 을 한 줄씩 찍어 주세요.',
            'Make <code>static int fee(int kg)</code>: 3000 for 5kg or less, 5000 for 20kg or less, and above that 5000 plus 100 for every kg over 20. Print fee(3), fee(12), fee(30), one per line.',
        ),
        starter: t(
            'public class Main {\n    // 1) static int fee(int kg) 만들기\n    // 2) 5kg 이하 3000, 20kg 이하 5000 돌려주기\n    // 3) 더 무거우면 5000 + 20kg 넘는 1kg 마다 100\n\n    public static void main(String[] args) {\n        // 4) fee(3), fee(12), fee(30) 을 한 줄씩 찍기\n    }\n}',
            'public class Main {\n    // 1) Make static int fee(int kg)\n    // 2) Return 3000 up to 5kg, 5000 up to 20kg\n    // 3) Heavier: 5000 + 100 per kg over 20\n\n    public static void main(String[] args) {\n        // 4) Print fee(3), fee(12), fee(30), one per line\n    }\n}',
        ),
        expected: '3000\n5000\n6000',
        mustInclude: [
            {
                re: 'static\\s+int\\s+fee\\s*\\(',
                msg: t(
                    '<code>static int fee(int kg)</code> 를 만들어 주세요.',
                    'Make <code>static int fee(int kg)</code>.',
                ),
            },
        ],
        hints: [
            t(
                'if (kg <= 5) return 3000; if (kg <= 20) return 5000; …',
                'if (kg <= 5) return 3000; if (kg <= 20) return 5000; …',
            ),
            'return 5000 + (kg - 20) * 100;',
        ],
        solution:
            'public class Main {\n    static int fee(int kg) {\n        if (kg <= 5) return 3000;\n        if (kg <= 20) return 5000;\n        return 5000 + (kg - 20) * 100;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(fee(3));\n        System.out.println(fee(12));\n        System.out.println(fee(30));\n    }\n}',
    },
    {
        id: 'hq-wordcount',
        needs: 'parttime',
        level: 3,
        title: t('택배사 집계', 'Courier tally'),
        prompt: t(
            '문자열 <code>"번개 하늘 번개 바다 번개"</code> 를 공백으로 나눠서 택배사별 개수를 세고, 이름 순서대로 "이름 개수" 로 찍어 주세요.',
            'Split <code>"Bolt Sky Bolt Ocean Bolt"</code> at spaces, count each courier, and print "name count" in name order.',
        ),
        starter:
            'import java.util.*;\n\n' +
            main(
                t(
                    'String s = "번개 하늘 번개 바다 번개";\nTreeMap<String, Integer> c = new TreeMap<>();\n\n// 1) s 를 공백으로 나눠 하나씩 보기\n\n// 2) 그 이름의 개수 +1 (처음이면 0 에서)\n\n// 3) 이름 순서대로 "이름 개수" 찍기\n',
                    'String s = "Bolt Sky Bolt Ocean Bolt";\nTreeMap<String, Integer> c = new TreeMap<>();\n\n// 1) Split s by spaces, look at each one\n\n// 2) Add 1 to that name (new names start at 0)\n\n// 3) Print "name count" in name order\n',
                ),
            ),
        expected: t('바다 1\n번개 3\n하늘 1', 'Bolt 3\nOcean 1\nSky 1'),
        mustInclude: [
            { re: 'Map', msg: t('<code>TreeMap</code> 으로 세 주세요.', 'Count with a <code>TreeMap</code>.') },
            { re: 'split', msg: t('<code>split(" ")</code> 으로 나눠 주세요.', 'Split with <code>split(" ")</code>.') },
        ],
        hints: [
            'TreeMap<String, Integer> c = new TreeMap<>(); for (String w : s.split(" ")) c.put(w, c.getOrDefault(w, 0) + 1);',
            'for (String k : c.keySet()) System.out.println(k + " " + c.get(k));',
        ],
        solution:
            'import java.util.*;\n\n' +
            main(
                `String s = "${t('번개 하늘 번개 바다 번개', 'Bolt Sky Bolt Ocean Bolt')}";\nTreeMap<String, Integer> c = new TreeMap<>();\nfor (String w : s.split(" ")) {\n    c.put(w, c.getOrDefault(w, 0) + 1);\n}\nfor (String k : c.keySet()) {\n    System.out.println(k + " " + c.get(k));\n}`,
            ),
    },
];
