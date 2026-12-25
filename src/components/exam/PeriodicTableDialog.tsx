import * as React from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { Search } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui';
import { STRINGS } from '@/lib/strings';
import { cn } from '@/lib/utils';
import { RichText } from './RichText';

type ElemCategory =
  | 'alkali'
  | 'alkaline'
  | 'transition'
  | 'post'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble'
  | 'lanthanide'
  | 'actinide';

interface ElementInfo {
  z: number;
  sym: string;
  nameTh: string;
  mass: string;
  group: number; // 1-18, or 0 for f-block
  period: number; // 1-7
  cat: ElemCategory;
}

// Standard TCAS A-Level rounded atomic masses for all 118 elements
const ELEMENTS: ElementInfo[] = [
  { z: 1, sym: 'H', nameTh: 'ไฮโดรเจน', mass: '1.0', group: 1, period: 1, cat: 'nonmetal' },
  { z: 2, sym: 'He', nameTh: 'ฮีเลียม', mass: '4.0', group: 18, period: 1, cat: 'noble' },
  { z: 3, sym: 'Li', nameTh: 'ลิเทียม', mass: '6.9', group: 1, period: 2, cat: 'alkali' },
  { z: 4, sym: 'Be', nameTh: 'เบริลเลียม', mass: '9.0', group: 2, period: 2, cat: 'alkaline' },
  { z: 5, sym: 'B', nameTh: 'โบรอน', mass: '10.8', group: 13, period: 2, cat: 'metalloid' },
  { z: 6, sym: 'C', nameTh: 'คาร์บอน', mass: '12.0', group: 14, period: 2, cat: 'nonmetal' },
  { z: 7, sym: 'N', nameTh: 'ไนโตรเจน', mass: '14.0', group: 15, period: 2, cat: 'nonmetal' },
  { z: 8, sym: 'O', nameTh: 'ออกซิเจน', mass: '16.0', group: 16, period: 2, cat: 'nonmetal' },
  { z: 9, sym: 'F', nameTh: 'ฟลูออรีน', mass: '19.0', group: 17, period: 2, cat: 'halogen' },
  { z: 10, sym: 'Ne', nameTh: 'นีออน', mass: '20.2', group: 18, period: 2, cat: 'noble' },
  { z: 11, sym: 'Na', nameTh: 'โซเดียม', mass: '23.0', group: 1, period: 3, cat: 'alkali' },
  { z: 12, sym: 'Mg', nameTh: 'แมกนีเซียม', mass: '24.3', group: 2, period: 3, cat: 'alkaline' },
  { z: 13, sym: 'Al', nameTh: 'อะลูมิเนียม', mass: '27.0', group: 13, period: 3, cat: 'post' },
  { z: 14, sym: 'Si', nameTh: 'ซิลิคอน', mass: '28.1', group: 14, period: 3, cat: 'metalloid' },
  { z: 15, sym: 'P', nameTh: 'ฟอสฟอรัส', mass: '31.0', group: 15, period: 3, cat: 'nonmetal' },
  { z: 16, sym: 'S', nameTh: 'กำมะถัน', mass: '32.1', group: 16, period: 3, cat: 'nonmetal' },
  { z: 17, sym: 'Cl', nameTh: 'คลอรีน', mass: '35.5', group: 17, period: 3, cat: 'halogen' },
  { z: 18, sym: 'Ar', nameTh: 'อาร์กอน', mass: '39.9', group: 18, period: 3, cat: 'noble' },
  { z: 19, sym: 'K', nameTh: 'โพแทสเซียม', mass: '39.1', group: 1, period: 4, cat: 'alkali' },
  { z: 20, sym: 'Ca', nameTh: 'แคลเซียม', mass: '40.1', group: 2, period: 4, cat: 'alkaline' },
  { z: 21, sym: 'Sc', nameTh: 'สแกนเดียม', mass: '45.0', group: 3, period: 4, cat: 'transition' },
  { z: 22, sym: 'Ti', nameTh: 'ไทเทเนียม', mass: '47.9', group: 4, period: 4, cat: 'transition' },
  { z: 23, sym: 'V', nameTh: 'วาเนเดียม', mass: '50.9', group: 5, period: 4, cat: 'transition' },
  { z: 24, sym: 'Cr', nameTh: 'โครเมียม', mass: '52.0', group: 6, period: 4, cat: 'transition' },
  { z: 25, sym: 'Mn', nameTh: 'แมงกานีส', mass: '54.9', group: 7, period: 4, cat: 'transition' },
  { z: 26, sym: 'Fe', nameTh: 'เหล็ก', mass: '55.8', group: 8, period: 4, cat: 'transition' },
  { z: 27, sym: 'Co', nameTh: 'โคบอลต์', mass: '58.9', group: 9, period: 4, cat: 'transition' },
  { z: 28, sym: 'Ni', nameTh: 'นิกเกิล', mass: '58.7', group: 10, period: 4, cat: 'transition' },
  { z: 29, sym: 'Cu', nameTh: 'ทองแดง', mass: '63.5', group: 11, period: 4, cat: 'transition' },
  { z: 30, sym: 'Zn', nameTh: 'สังกะสี', mass: '65.4', group: 12, period: 4, cat: 'transition' },
  { z: 31, sym: 'Ga', nameTh: 'แกลเลียม', mass: '69.7', group: 13, period: 4, cat: 'post' },
  { z: 32, sym: 'Ge', nameTh: 'เจอร์เมเนียม', mass: '72.6', group: 14, period: 4, cat: 'metalloid' },
  { z: 33, sym: 'As', nameTh: 'สารหนู', mass: '74.9', group: 15, period: 4, cat: 'metalloid' },
  { z: 34, sym: 'Se', nameTh: 'ซีลีเนียม', mass: '79.0', group: 16, period: 4, cat: 'nonmetal' },
  { z: 35, sym: 'Br', nameTh: 'โบรมีน', mass: '79.9', group: 17, period: 4, cat: 'halogen' },
  { z: 36, sym: 'Kr', nameTh: 'คริปทอน', mass: '83.8', group: 18, period: 4, cat: 'noble' },
  { z: 37, sym: 'Rb', nameTh: 'รูบิเดียม', mass: '85.5', group: 1, period: 5, cat: 'alkali' },
  { z: 38, sym: 'Sr', nameTh: 'สตรอนเชียม', mass: '87.6', group: 2, period: 5, cat: 'alkaline' },
  { z: 39, sym: 'Y', nameTh: 'อิตเทรียม', mass: '88.9', group: 3, period: 5, cat: 'transition' },
  { z: 40, sym: 'Zr', nameTh: 'เซอร์โคเนียม', mass: '91.2', group: 4, period: 5, cat: 'transition' },
  { z: 41, sym: 'Nb', nameTh: 'ไนโอเบียม', mass: '92.9', group: 5, period: 5, cat: 'transition' },
  { z: 42, sym: 'Mo', nameTh: 'โมลิบดีนัม', mass: '95.9', group: 6, period: 5, cat: 'transition' },
  { z: 43, sym: 'Tc', nameTh: 'เทคนีเชียม', mass: '(98)', group: 7, period: 5, cat: 'transition' },
  { z: 44, sym: 'Ru', nameTh: 'รูทีเนียม', mass: '101.1', group: 8, period: 5, cat: 'transition' },
  { z: 45, sym: 'Rh', nameTh: 'โรเดียม', mass: '102.9', group: 9, period: 5, cat: 'transition' },
  { z: 46, sym: 'Pd', nameTh: 'แพลเลเดียม', mass: '106.4', group: 10, period: 5, cat: 'transition' },
  { z: 47, sym: 'Ag', nameTh: 'เงิน', mass: '107.9', group: 11, period: 5, cat: 'transition' },
  { z: 48, sym: 'Cd', nameTh: 'แคดเมียม', mass: '112.4', group: 12, period: 5, cat: 'transition' },
  { z: 49, sym: 'In', nameTh: 'อินเดียม', mass: '114.8', group: 13, period: 5, cat: 'post' },
  { z: 50, sym: 'Sn', nameTh: 'ดีบุก', mass: '118.7', group: 14, period: 5, cat: 'post' },
  { z: 51, sym: 'Sb', nameTh: 'พลวง', mass: '121.8', group: 15, period: 5, cat: 'metalloid' },
  { z: 52, sym: 'Te', nameTh: 'เทลลูเรียม', mass: '127.6', group: 16, period: 5, cat: 'metalloid' },
  { z: 53, sym: 'I', nameTh: 'ไอโอดีน', mass: '126.9', group: 17, period: 5, cat: 'halogen' },
  { z: 54, sym: 'Xe', nameTh: 'ซีนอน', mass: '131.3', group: 18, period: 5, cat: 'noble' },
  { z: 55, sym: 'Cs', nameTh: 'ซีเซียม', mass: '132.9', group: 1, period: 6, cat: 'alkali' },
  { z: 56, sym: 'Ba', nameTh: 'แบเรียม', mass: '137.3', group: 2, period: 6, cat: 'alkaline' },
  { z: 57, sym: 'La', nameTh: 'แลนทานัม', mass: '138.9', group: 0, period: 6, cat: 'lanthanide' },
  { z: 58, sym: 'Ce', nameTh: 'ซีเรียม', mass: '140.1', group: 0, period: 6, cat: 'lanthanide' },
  {
    z: 59,
    sym: 'Pr',
    nameTh: 'เพรซีโอดิเมียม',
    mass: '140.9',
    group: 0,
    period: 6,
    cat: 'lanthanide',
  },
  { z: 60, sym: 'Nd', nameTh: 'นีโอดิเมียม', mass: '144.2', group: 0, period: 6, cat: 'lanthanide' },
  { z: 61, sym: 'Pm', nameTh: 'โพรมีเทียม', mass: '(145)', group: 0, period: 6, cat: 'lanthanide' },
  { z: 62, sym: 'Sm', nameTh: 'ซาแมเรียม', mass: '150.4', group: 0, period: 6, cat: 'lanthanide' },
  { z: 63, sym: 'Eu', nameTh: 'ยูโรเพียม', mass: '152.0', group: 0, period: 6, cat: 'lanthanide' },
  { z: 64, sym: 'Gd', nameTh: 'แกโดลิเนียม', mass: '157.3', group: 0, period: 6, cat: 'lanthanide' },
  { z: 65, sym: 'Tb', nameTh: 'เทอร์เบียม', mass: '158.9', group: 0, period: 6, cat: 'lanthanide' },
  { z: 66, sym: 'Dy', nameTh: 'ดิสโพรเซียม', mass: '162.5', group: 0, period: 6, cat: 'lanthanide' },
  { z: 67, sym: 'Ho', nameTh: 'โฮลเมียม', mass: '164.9', group: 0, period: 6, cat: 'lanthanide' },
  { z: 68, sym: 'Er', nameTh: 'เออร์เบียม', mass: '167.3', group: 0, period: 6, cat: 'lanthanide' },
  { z: 69, sym: 'Tm', nameTh: 'ทูเลียม', mass: '168.9', group: 0, period: 6, cat: 'lanthanide' },
  { z: 70, sym: 'Yb', nameTh: 'อิตเทอร์เบียม', mass: '173.1', group: 0, period: 6, cat: 'lanthanide' },
  { z: 71, sym: 'Lu', nameTh: 'ลูทีเชียม', mass: '175.0', group: 0, period: 6, cat: 'lanthanide' },
  { z: 72, sym: 'Hf', nameTh: 'แฮฟเนียม', mass: '178.5', group: 4, period: 6, cat: 'transition' },
  { z: 73, sym: 'Ta', nameTh: 'แทนทาลัม', mass: '180.9', group: 5, period: 6, cat: 'transition' },
  { z: 74, sym: 'W', nameTh: 'ทังสเตน', mass: '183.8', group: 6, period: 6, cat: 'transition' },
  { z: 75, sym: 'Re', nameTh: 'รีเนียม', mass: '186.2', group: 7, period: 6, cat: 'transition' },
  { z: 76, sym: 'Os', nameTh: 'ออสเมียม', mass: '190.2', group: 8, period: 6, cat: 'transition' },
  { z: 77, sym: 'Ir', nameTh: 'อิริเดียม', mass: '192.2', group: 9, period: 6, cat: 'transition' },
  { z: 78, sym: 'Pt', nameTh: 'แพลทินัม', mass: '195.1', group: 10, period: 6, cat: 'transition' },
  { z: 79, sym: 'Au', nameTh: 'ทองคำ', mass: '197.0', group: 11, period: 6, cat: 'transition' },
  { z: 80, sym: 'Hg', nameTh: 'ปรอท', mass: '200.6', group: 12, period: 6, cat: 'transition' },
  { z: 81, sym: 'Tl', nameTh: 'แทลเลียม', mass: '204.4', group: 13, period: 6, cat: 'post' },
  { z: 82, sym: 'Pb', nameTh: 'ตะกั่ว', mass: '207.2', group: 14, period: 6, cat: 'post' },
  { z: 83, sym: 'Bi', nameTh: 'บิสมัท', mass: '209.0', group: 15, period: 6, cat: 'post' },
  { z: 84, sym: 'Po', nameTh: 'พอโลเนียม', mass: '(209)', group: 16, period: 6, cat: 'post' },
  { z: 85, sym: 'At', nameTh: 'แอสทาทีน', mass: '(210)', group: 17, period: 6, cat: 'halogen' },
  { z: 86, sym: 'Rn', nameTh: 'เรดอน', mass: '(222)', group: 18, period: 6, cat: 'noble' },
  { z: 87, sym: 'Fr', nameTh: 'แฟรนเซียม', mass: '(223)', group: 1, period: 7, cat: 'alkali' },
  { z: 88, sym: 'Ra', nameTh: 'เรเดียม', mass: '(226)', group: 2, period: 7, cat: 'alkaline' },
  { z: 89, sym: 'Ac', nameTh: 'แอกทิเนียม', mass: '(227)', group: 0, period: 7, cat: 'actinide' },
  { z: 90, sym: 'Th', nameTh: 'ทอเรียม', mass: '232.0', group: 0, period: 7, cat: 'actinide' },
  { z: 91, sym: 'Pa', nameTh: 'โพรแทกทิเนียม', mass: '231.0', group: 0, period: 7, cat: 'actinide' },
  { z: 92, sym: 'U', nameTh: 'ยูเรเนียม', mass: '238.0', group: 0, period: 7, cat: 'actinide' },
  { z: 93, sym: 'Np', nameTh: 'เนปทูเนียม', mass: '(237)', group: 0, period: 7, cat: 'actinide' },
  { z: 94, sym: 'Pu', nameTh: 'พลูโทเนียม', mass: '(244)', group: 0, period: 7, cat: 'actinide' },
  { z: 95, sym: 'Am', nameTh: 'อะเมริเซียม', mass: '(243)', group: 0, period: 7, cat: 'actinide' },
  { z: 96, sym: 'Cm', nameTh: 'คูเรียม', mass: '(247)', group: 0, period: 7, cat: 'actinide' },
  { z: 97, sym: 'Bk', nameTh: 'เบอร์คีเลียม', mass: '(247)', group: 0, period: 7, cat: 'actinide' },
  { z: 98, sym: 'Cf', nameTh: 'แคลิฟอร์เนียม', mass: '(251)', group: 0, period: 7, cat: 'actinide' },
  { z: 99, sym: 'Es', nameTh: 'ไอน์สไตเนียม', mass: '(252)', group: 0, period: 7, cat: 'actinide' },
  { z: 100, sym: 'Fm', nameTh: 'เฟอร์เมียม', mass: '(257)', group: 0, period: 7, cat: 'actinide' },
  { z: 101, sym: 'Md', nameTh: 'เมนเดลีเวียม', mass: '(258)', group: 0, period: 7, cat: 'actinide' },
  { z: 102, sym: 'No', nameTh: 'โนเบเลียม', mass: '(259)', group: 0, period: 7, cat: 'actinide' },
  { z: 103, sym: 'Lr', nameTh: 'ลอว์เรนเซียม', mass: '(266)', group: 0, period: 7, cat: 'actinide' },
  {
    z: 104,
    sym: 'Rf',
    nameTh: 'รัทเทอร์ฟอร์เดียม',
    mass: '(267)',
    group: 4,
    period: 7,
    cat: 'transition',
  },
  { z: 105, sym: 'Db', nameTh: 'ดุบเนียม', mass: '(268)', group: 5, period: 7, cat: 'transition' },
  { z: 106, sym: 'Sg', nameTh: 'ซีบอร์เกียม', mass: '(269)', group: 6, period: 7, cat: 'transition' },
  { z: 107, sym: 'Bh', nameTh: 'โบห์เรียม', mass: '(270)', group: 7, period: 7, cat: 'transition' },
  { z: 108, sym: 'Hs', nameTh: 'ฮัสเซียม', mass: '(277)', group: 8, period: 7, cat: 'transition' },
  { z: 109, sym: 'Mt', nameTh: 'ไมต์เนเรียม', mass: '(278)', group: 9, period: 7, cat: 'transition' },
  {
    z: 110,
    sym: 'Ds',
    nameTh: 'ดาร์มสตัดเทียม',
    mass: '(281)',
    group: 10,
    period: 7,
    cat: 'transition',
  },
  {
    z: 111,
    sym: 'Rg',
    nameTh: 'เรินต์เกเนียม',
    mass: '(282)',
    group: 11,
    period: 7,
    cat: 'transition',
  },
  {
    z: 112,
    sym: 'Cn',
    nameTh: 'โคเปอร์นิเซียม',
    mass: '(285)',
    group: 12,
    period: 7,
    cat: 'transition',
  },
  { z: 113, sym: 'Nh', nameTh: 'นิโฮเนียม', mass: '(286)', group: 13, period: 7, cat: 'post' },
  { z: 114, sym: 'Fl', nameTh: 'ฟลีโรเวียม', mass: '(289)', group: 14, period: 7, cat: 'post' },
  { z: 115, sym: 'Mc', nameTh: 'มอสโกเวียม', mass: '(290)', group: 15, period: 7, cat: 'post' },
  { z: 116, sym: 'Lv', nameTh: 'ลิเวอร์มอเรียม', mass: '(293)', group: 16, period: 7, cat: 'post' },
  { z: 117, sym: 'Ts', nameTh: 'เทนเนสซีน', mass: '(294)', group: 17, period: 7, cat: 'halogen' },
  { z: 118, sym: 'Og', nameTh: 'ออกาเนสซอน', mass: '(294)', group: 18, period: 7, cat: 'noble' },
];

const CAT_COLORS: Record<ElemCategory, string> = {
  alkali:
    'bg-rose-50 border-rose-300 text-rose-900 dark:bg-rose-950/60 dark:border-rose-800 dark:text-rose-200',
  alkaline:
    'bg-orange-50 border-orange-300 text-orange-900 dark:bg-orange-950/60 dark:border-orange-800 dark:text-orange-200',
  transition:
    'bg-amber-50 border-amber-300 text-amber-900 dark:bg-amber-950/50 dark:border-amber-800 dark:text-amber-200',
  post: 'bg-emerald-50 border-emerald-300 text-emerald-900 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-200',
  metalloid:
    'bg-teal-50 border-teal-300 text-teal-900 dark:bg-teal-950/50 dark:border-teal-800 dark:text-teal-200',
  nonmetal:
    'bg-sky-50 border-sky-300 text-sky-900 dark:bg-sky-950/60 dark:border-sky-800 dark:text-sky-200',
  halogen:
    'bg-indigo-50 border-indigo-300 text-indigo-900 dark:bg-indigo-950/60 dark:border-indigo-800 dark:text-indigo-200',
  noble:
    'bg-violet-50 border-violet-300 text-violet-900 dark:bg-violet-950/60 dark:border-violet-800 dark:text-violet-200',
  lanthanide:
    'bg-fuchsia-50 border-fuchsia-300 text-fuchsia-900 dark:bg-fuchsia-950/50 dark:border-fuchsia-800 dark:text-fuchsia-200',
  actinide:
    'bg-slate-100 border-slate-300 text-slate-900 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-200',
};

const CONSTANTS_LIST = [
  {
    name: 'ค่าคงที่แก๊ส (ความดันบรรยากาศ)',
    expr: '$R = 0.0821\\ \\text{L}\\cdot\\text{atm}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1}$',
  },
  {
    name: 'ค่าคงที่แก๊ส (พลังงาน SI)',
    expr: '$R = 8.314\\ \\text{J}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1}$',
  },
  { name: 'เลขอาโวกาโดร', expr: '$N_A = 6.02 \\times 10^{23}\\ \\text{mol}^{-1}$' },
  { name: 'ค่าคงที่การแตกตัวของน้ำ (ที่ $25^\\circ\\text{C}$)', expr: '$K_w = 1.0 \\times 10^{-14}$' },
  { name: 'ค่าคงที่ฟาราเดย์', expr: '$F = 96{,}500\\ \\text{C}\\cdot\\text{mol}^{-1}$' },
  {
    name: 'ปริมาตรต่อโมลของแก๊สที่ STP ($0^\\circ\\text{C}, 1\\ \\text{atm}$)',
    expr: '$V_m = 22.4\\ \\text{L}\\cdot\\text{mol}^{-1}$',
  },
  { name: 'ค่าคงที่ของพลังค์', expr: '$h = 6.626 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}$' },
  {
    name: 'อัตราเร็วแสงในสุญญากาศ',
    expr: '$c = 3.00 \\times 10^{8}\\ \\text{m}\\cdot\\text{s}^{-1}$',
  },
  { name: 'ความสัมพันธ์เคลวินกับองศาเซลเซียส', expr: '$T(\\text{K}) = t(^\\circ\\text{C}) + 273.15$' },
];

export default function PeriodicTableDialog({
  open,
  onOpenChange,
  onCloseAutoFocus,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCloseAutoFocus?: (event: Event) => void;
}): React.ReactElement {
  const [query, setQuery] = React.useState('');
  const [selected, setSelected] = React.useState<ElementInfo>(ELEMENTS[5]); // Carbon default

  const qLower = query.trim().toLowerCase();
  const isMatch = (el: ElementInfo) => {
    if (!qLower) return true;
    return (
      el.sym.toLowerCase().includes(qLower) ||
      String(el.z) === qLower ||
      el.nameTh.toLowerCase().includes(qLower)
    );
  };

  const mainGrid = React.useMemo(() => {
    const map = new Map<string, ElementInfo>();
    for (const el of ELEMENTS) {
      if (el.group > 0) map.set(`${el.period}-${el.group}`, el);
    }
    return map;
  }, []);

  const lanthanides = React.useMemo(() => ELEMENTS.filter((e) => e.cat === 'lanthanide'), []);
  const actinides = React.useMemo(() => ELEMENTS.filter((e) => e.cat === 'actinide'), []);
  const matchedAny = ELEMENTS.some(isMatch);

  const renderCell = (el: ElementInfo) => {
    const matched = isMatch(el);
    const active = selected.z === el.z;
    return (
      <button
        key={el.z}
        type="button"
        onClick={() => setSelected(el)}
        aria-label={`${el.z} ${el.sym} ${el.nameTh} ${el.mass}`}
        className={cn(
          'flex flex-col items-center justify-center rounded-md border p-1 text-center leading-tight transition',
          CAT_COLORS[el.cat],
          active && 'ring-2 ring-brand ring-offset-1 ring-offset-surface',
          qLower && !matched && 'opacity-20',
        )}
      >
        <span className="text-[9px] font-medium opacity-80">{el.z}</span>
        <span className="text-xs font-bold">{el.sym}</span>
        <span className="text-[8px] font-mono opacity-80">{el.mass}</span>
      </button>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        title={STRINGS.periodicTable.dialogTitle}
        description={STRINGS.periodicTable.dialogDesc}
        onCloseAutoFocus={onCloseAutoFocus}
        className="max-w-5xl"
      >
        <Tabs.Root defaultValue="table" className="space-y-4">
          <Tabs.List className="grid grid-cols-2 gap-2 rounded-xl border border-border bg-surface-muted/50 p-1">
            <Tabs.Trigger
              value="table"
              className="min-h-[44px] rounded-lg px-3 py-1.5 text-xs font-semibold text-ink-muted transition data-[state=active]:bg-brand-solid data-[state=active]:text-white sm:text-sm"
            >
              {STRINGS.periodicTable.tabTable}
            </Tabs.Trigger>
            <Tabs.Trigger
              value="constants"
              className="min-h-[44px] rounded-lg px-3 py-1.5 text-xs font-semibold text-ink-muted transition data-[state=active]:bg-brand-solid data-[state=active]:text-white sm:text-sm"
            >
              {STRINGS.periodicTable.tabConstants}
            </Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value="table" className="space-y-3">
            {/* Search & Selected Element Banner */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={STRINGS.periodicTable.searchPlaceholder}
                  aria-label={STRINGS.periodicTable.searchPlaceholder}
                  className="min-h-[44px] w-full rounded-xl border border-border bg-paper pl-9 pr-3 text-sm text-ink"
                />
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-border bg-surface-muted/60 px-3.5 py-2 text-xs">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brand/30 bg-brand-soft font-mono text-base font-bold text-brand">
                  {selected.sym}
                </span>
                <div>
                  <p className="font-bold text-ink">
                    {selected.nameTh} ({STRINGS.periodicTable.atomicNumberLabel} {selected.z})
                  </p>
                  <p className="text-ink-muted">
                    {STRINGS.periodicTable.atomicMassLabel}: <strong>{selected.mass}</strong> •{' '}
                    {STRINGS.periodicTable.groupPeriodLabel}:{' '}
                    {selected.group > 0 ? selected.group : 'f-block'} / {selected.period}
                  </p>
                </div>
              </div>
            </div>

            {!matchedAny ? (
              <p className="py-4 text-center text-sm text-ink-muted">
                {STRINGS.periodicTable.noMatch}
              </p>
            ) : null}

            {/* Scrollable 18-column Periodic Table */}
            <div className="overflow-x-auto pb-2">
              <div className="min-w-[780px] space-y-2">
                <div
                  className="grid grid-cols-18 gap-1 text-center text-[10px] font-semibold text-ink-muted"
                  style={{ gridTemplateColumns: 'repeat(18, minmax(0, 1fr))' }}
                >
                  {Array.from({ length: 18 }, (_, i) => (
                    <span key={i}>{i + 1}</span>
                  ))}
                </div>

                {[1, 2, 3, 4, 5, 6, 7].map((period) => (
                  <div
                    key={period}
                    className="grid gap-1"
                    style={{ gridTemplateColumns: 'repeat(18, minmax(0, 1fr))' }}
                  >
                    {Array.from({ length: 18 }, (_, idx) => {
                      const group = idx + 1;
                      const el = mainGrid.get(`${period}-${group}`);
                      if (el) return renderCell(el);
                      if (period === 6 && group === 3) {
                        return (
                          <div
                            key="la-placeholder"
                            className="flex items-center justify-center rounded-md border border-dashed border-fuchsia-300 text-[9px] font-semibold text-fuchsia-700 dark:text-fuchsia-300"
                          >
                            57–71
                          </div>
                        );
                      }
                      if (period === 7 && group === 3) {
                        return (
                          <div
                            key="ac-placeholder"
                            className="flex items-center justify-center rounded-md border border-dashed border-slate-400 text-[9px] font-semibold text-slate-600 dark:text-slate-300"
                          >
                            89–103
                          </div>
                        );
                      }
                      return <div key={`empty-${period}-${group}`} />;
                    })}
                  </div>
                ))}

                {/* f-block Lanthanides & Actinides */}
                <div className="mt-3 space-y-1.5 border-t border-border pt-2.5">
                  <div className="flex items-center gap-2">
                    <span className="w-24 shrink-0 text-[10px] font-semibold text-ink-muted">
                      {STRINGS.periodicTable.lanthanides}
                    </span>
                    <div
                      className="grid flex-1 gap-1"
                      style={{ gridTemplateColumns: 'repeat(15, minmax(0, 1fr))' }}
                    >
                      {lanthanides.map(renderCell)}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-24 shrink-0 text-[10px] font-semibold text-ink-muted">
                      {STRINGS.periodicTable.actinides}
                    </span>
                    <div
                      className="grid flex-1 gap-1"
                      style={{ gridTemplateColumns: 'repeat(15, minmax(0, 1fr))' }}
                    >
                      {actinides.map(renderCell)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Tabs.Content>

          <Tabs.Content value="constants" className="space-y-3">
            <div className="grid gap-2.5 sm:grid-cols-2">
              {CONSTANTS_LIST.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-border bg-surface-muted/40 p-3"
                >
                  <p className="text-xs font-medium text-ink-muted">{item.name}</p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    <RichText text={item.expr} />
                  </p>
                </div>
              ))}
            </div>
            <p className="text-xs text-ink-muted">{STRINGS.periodicTable.constantsNote}</p>
          </Tabs.Content>
        </Tabs.Root>
      </DialogContent>
    </Dialog>
  );
}
