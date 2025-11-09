import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const {
      name,
      description,
      email,
      phone,
      address,
      region,
      funding
    } = await request.json();

    if (!name || !email) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      );
    }

    // Check if organization already exists
    const existingOrg = await db.organization.findUnique({
      where: { email }
    });

    if (existingOrg) {
      return NextResponse.json(
        { error: 'Organization with this email already exists' },
        { status: 400 }
      );
    }

    const organization = await db.organization.create({
      data: {
        name,
        description,
        email,
        phone,
        address,
        region,
        funding,
        isVerified: false // Requires admin verification
      }
    });

    return NextResponse.json({
      message: 'Organization registered successfully',
      organization
    });

  } catch (error) {
    console.error('Error creating organization:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const verified = searchParams.get('verified');
    const region = searchParams.get('region');

    let whereClause: any = {};

    if (verified !== null) {
      whereClause.isVerified = verified === 'true';
    }

    if (region) {
      whereClause.region = region;
    }

    const organizations = await db.organization.findMany({
      where: whereClause,
      include: {
        users: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true
          }
        },
        volunteers: {
          select: {
            id: true,
            volunteerType: true,
            isApproved: true,
            user: {
              select: {
                name: true,
                email: true
              }
            }
          }
        },
        helpRequests: {
          select: {
            id: true,
            status: true,
            priority: true
          }
        },
        _count: {
          select: {
            users: true,
            volunteers: true,
            helpRequests: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json({ organizations });

  } catch (error) {
    console.error('Error fetching organizations:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}