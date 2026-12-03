import {NextResponse} from 'next/server';
import {isOwner} from '../../../../lib/iris-owner';
export async function GET(){return NextResponse.json({owner:await isOwner()},{headers:{'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow'}});}
