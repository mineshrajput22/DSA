function majorityElement(nums: number[]): number {


    let candidate = nums[0]
    let count = 0

    for (const num of nums) {
        if (count == 0) {
            candidate = num
        }

        count += num === candidate ? 1 : -1
    }   

    return candidate!


    // const numMap = new Map<number, number>();
    // for (const num of nums) {
    //     numMap.set(num, (numMap.get(num) || 0) + 1)
    //     if (numMap.get(num) > nums.length / 2) {
    //         return num
    //     }
    // }

};