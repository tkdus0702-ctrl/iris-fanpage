import {NextResponse} from 'next/server';
import {isAdmin} from '../../../../lib/iris-admin';
export async function GET(){return NextResponse.json({admin:await isAdmin()},{headers:{'Cache-Control':'no-store'}});}
