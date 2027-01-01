import {z} from 'zod'
const integer=z.number().int().min(0).max(10000)
const cash=z.number().finite().min(0).max(1e10).nullable()
const log=z.object({reading:integer,connection:integer,notes:integer,talks:integer,recall:integer,applied:integer,note:z.string().max(400)})
export const circleSchema=z.object({
 start:z.string().date(),weeks:z.array(log.nullable()).length(13),
 contacts:integer.nullable(),spent:cash,returns:cash,ratings:z.array(z.number().int().min(0).max(10).nullable()).length(5),
 decision:z.enum(['Pending','Continue','Adjust','Stop']),reflection:z.string().max(600)
})
