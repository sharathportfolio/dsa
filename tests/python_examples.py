"""Run trusted bundled Python examples with the standard library."""
import json, unittest
from pathlib import Path
BASE=Path(__file__).resolve().parents[1]/'content'
class ListNode:
    def __init__(self,val=0,next=None): self.val=val; self.next=next
def linked(a,cls=ListNode):
    head=None
    for v in reversed(a):
        n=cls(v);n.next=head;head=n
    return head
def values(n):
    out=[]
    while n:
        out.append(n.val if hasattr(n,'val') else n.value);n=n.next
        if len(out)>100: raise AssertionError('cycle')
    return out
def variants(cat,slug): return json.loads((BASE/cat/(slug+'.solutions.json')).read_text())
def scope(v):
    d={'ListNode':ListNode};exec(compile(v['code']['Python'],'<trusted-example>','exec'),d);return d
class PythonExamples(unittest.TestCase):
    def test_all_parse(self):
        for p in BASE.glob('*/*.solutions.json'):
            for v in json.loads(p.read_text()): compile(v['code']['Python'],str(p),'exec')
    def test_two_sum(self):
        for v in variants('problems','two-sum'):
            f=scope(v)['Solution']().twoSum
            for a,t in [([2,7,11,15],9),([3,3],6),([-3,4,3,90],0)]:
                i,j=f(a,t);self.assertNotEqual(i,j);self.assertEqual(a[i]+a[j],t)
    def test_merge(self):
        for v in variants('problems','merge-two-sorted-lists'):
            d=scope(v)
            if 'Custom' in v['label']: f=d['LinkedList'].merge_two_lists;cls=d['Node']
            else: f=d['Solution']().mergeTwoLists;cls=ListNode
            self.assertEqual(values(f(linked([1,2,4],cls),linked([1,3,4],cls))),[1,1,2,3,4,4]);self.assertIsNone(f(None,None))
    def test_reverse(self):
        for v in variants('problems','reverse-linked-list'):
            f=scope(v)['Solution']().reverseList;self.assertEqual(values(f(linked([1,2,3]))),[3,2,1]);self.assertIsNone(f(None))
    def test_binary_search(self):
        for v in variants('problems','binary-search'):
            f=scope(v)['Solution']().search;self.assertEqual(f([-1,0,3,5,9,12],9),4);self.assertEqual(f([1,3,5],2),-1)
    def test_parentheses(self):
        for v in variants('problems','valid-parentheses'):
            f=scope(v)['Solution']().isValid;self.assertTrue(f('({[]})'));self.assertFalse(f('([)]'))
    def test_substring(self):
        for v in variants('problems','longest-substring-without-repeating-characters'):
            f=scope(v)['Solution']().lengthOfLongestSubstring;self.assertEqual(f('abcabcbb'),3);self.assertEqual(f(''),0)
    def test_sorts(self):
        for slug,fn in [('bubble-sort','bubble_sort'),('insertion-sort','insertion_sort'),('selection-sort','selection_sort'),('merge-sort','merge_sort')]:
            f=scope(variants('algorithms',slug)[0])[fn];self.assertEqual(f([5,1,3,1,0]),[0,1,1,3,5]);self.assertEqual(f([]),[])
if __name__=='__main__':unittest.main()
