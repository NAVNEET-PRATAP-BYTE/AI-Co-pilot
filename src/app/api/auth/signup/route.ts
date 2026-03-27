import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const { name, age, designation, username, password } = await request.json();
    
    const usersFilePath = path.join(process.cwd(), 'data', 'users.json');
    let users = [];
    
    if (fs.existsSync(usersFilePath)) {
      const usersData = fs.readFileSync(usersFilePath, 'utf8');
      users = JSON.parse(usersData);
    }
    
    if (users.find((u: any) => u.username === username)) {
      return NextResponse.json({ error: 'Username already exists' }, { status: 400 });
    }

    const newUser = { id: Date.now().toString(), name, age, designation, username, password };
    users.push(newUser);
    
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));

    const response = NextResponse.json({ success: true, user: newUser });
    response.cookies.set('auth-token', 'authenticated', { maxAge: 60 * 60 * 24 });
    return response;
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
  }
}
