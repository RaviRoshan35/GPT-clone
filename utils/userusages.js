

export const addUserTokenUsage= async (user,totalTokens)=>{
    user.usage.totalTokensUsed+=totalTokens;
    
    await user.save();

}