import { redisClient } from '../infra/cache/redisClient';

export const purchaseItem = async (productId: string, quantity: number) => {

    const luaScript = `
        local stock = tonumber(redis.call('get', KEYS[1]))
        local orderQty = tonumber(ARGV[1])
        
        if stock and stock >= orderQty then
            return redis.call('decrby', KEYS[1], orderQty)
        else
            return -1
        end
    `;

    const result = await redisClient.eval(luaScript, {
        keys: [`product:${productId}:stock`],
        arguments: [quantity.toString()]
    });

    return result as number;
};