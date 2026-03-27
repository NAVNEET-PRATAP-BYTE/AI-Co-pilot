import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();
    
    // Read from local JSON file
    const usersFilePath = path.join(process.cwd(), 'data', 'users.json');
    const usersData = fs.readFileSync(usersFilePath, 'utf8');
    const users = JSON.parse(usersData);

    const user = users.find((u: any) => u.username === username && u.password === password);

    if (user) {
      // In a real app we would use JWT or sessions here. 
      // For MVP we just return success and set a basic cookie to mimic login.
      const response = NextResponse.json({ success: true, user });
      response.cookies.set('auth-token', 'authenticated', { maxAge: 60 * 60 * 24 });
      return response;
    } else {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process login' }, { status: 500 });
  }
}
