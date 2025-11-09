import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const {
      userId,
      volunteerType,
      organizationId,
      skills,
      availability,
      currentLocation
    } = await request.json();

    if (!userId || !volunteerType) {
      return NextResponse.json(
        { error: 'UserId and volunteerType are required' },
        { status: 400 }
      );
    }

    // Check if user exists
    const user = await db.user.findUnique({
      where: { id: userId }
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Check if volunteer profile already exists
    const existingProfile = await db.volunteerProfile.findUnique({
      where: { userId }
    });

    if (existingProfile) {
      return NextResponse.json(
        { error: 'Volunteer profile already exists for this user' },
        { status: 400 }
      );
    }

    // If organizationId is provided, check if organization exists
    if (organizationId) {
      const organization = await db.organization.findUnique({
        where: { id: organizationId }
      });

      if (!organization) {
        return NextResponse.json(
          { error: 'Organization not found' },
          { status: 404 }
        );
      }
    }

    const volunteerProfile = await db.volunteerProfile.create({
      data: {
        userId,
        volunteerType,
        organizationId,
        skills,
        availability,
        currentLocation,
        isApproved: false // Requires approval
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        organization: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });

    // Update user role to VOLUNTEER
    await db.user.update({
      where: { id: userId },
      data: { role: 'VOLUNTEER' }
    });

    return NextResponse.json({
      message: 'Volunteer registration submitted successfully',
      volunteerProfile
    });

  } catch (error) {
    console.error('Error creating volunteer profile:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const approved = searchParams.get('approved');
    const organizationId = searchParams.get('organizationId');

    let whereClause: any = {};

    if (type) {
      whereClause.volunteerType = type;
    }

    if (approved !== null) {
      whereClause.isApproved = approved === 'true';
    }

    if (organizationId) {
      whereClause.organizationId = organizationId;
    }

    const volunteers = await db.volunteerProfile.findMany({
      where: whereClause,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true
          }
        },
        organization: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        verifiedPins: {
          select: {
            id: true
          }
        },
        assignedRequests: {
          select: {
            id: true,
            status: true
          }
        },
        completedRequests: {
          select: {
            id: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json({ volunteers });

  } catch (error) {
    console.error('Error fetching volunteers:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}