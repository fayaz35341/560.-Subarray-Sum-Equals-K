class Solution:
    def subarraySum(self, nums: List[int], k: int) -> int:
        count=0
        prefixS=0
        fre={0:1}
        
        for i in nums:
            prefixS+=i
            if prefixS-k in fre:
                count+= fre[prefixS-k]
            if prefixS in fre:
                fre[prefixS] +=1
            else:
                fre[prefixS]=1
        return count
