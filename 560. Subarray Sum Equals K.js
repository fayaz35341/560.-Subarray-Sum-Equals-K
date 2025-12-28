var subarraySum = function(nums, k) {
    // let presumMap = {0: 1};
    // let prefixsum = 0;
    // let count = 0;

    // for (let i = 0; i < nums.length; i++) {
    //     prefixsum += nums[i];
    //     let rem = prefixsum - k;

    //     if (rem in presumMap) {
    //         count += presumMap[rem];
    //     }

    //     presumMap[prefixsum] = (presumMap[prefixsum] || 0) + 1;
    // }

    // return count;
    let count=0
    let prefixS=0
    let fre={0:1}

    for(let i of  nums){
        prefixS+=i
        if (prefixS-k in fre){
            count+=fre[prefixS-k]
        }
        if (prefixS in fre){
            fre[prefixS]+=1
        }
        else{
            fre[prefixS]=1
        }
    }
    return count
};
