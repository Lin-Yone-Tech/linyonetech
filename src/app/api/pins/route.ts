import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const status = searchParams.get('status');
    const latitude = searchParams.get('lat');
    const longitude = searchParams.get('lng');
    const radius = searchParams.get('radius');

    let whereClause: any = {};

    if (type && type !== 'all') {
      whereClause.type = type;
    }

    if (status && status !== 'all') {
      whereClause.status = status;
    }

    // If coordinates and radius are provided, filter by location
    if (latitude && longitude && radius) {
      const lat = parseFloat(latitude);
      const lng = parseFloat(longitude);
      const r = parseFloat(radius);

      whereClause.AND = [
        {
          latitude: {
            gte: lat - (r / 111), // Approximate conversion
            lte: lat + (r / 111)
          }
        },
        {
          longitude: {
            gte: lng - (r / (111 * Math.cos(lat * Math.PI / 180))),
            lte: lng + (r / (111 * Math.cos(lat * Math.PI / 180)))
          }
        }
      ];
    }

    const pins = await db.pin.findMany({
      where: whereClause,
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        verifier: {
          select: {
            id: true,
            user: {
              select: {
                name: true,
                email: true
              }
            }
          }
        },
        supplier: {
          select: {
            id: true,
            user: {
              select: {
                name: true,
                email: true
              }
            }
          }
        },
        helpRequests: {
          include: {
            organization: {
              select: {
                name: true
              }
            },
            assignedVolunteer: {
              select: {
                user: {
                  select: {
                    name: true
                  }
                }
              }
            }
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json({ pins });

  } catch (error) {
    console.error('Error fetching pins:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const {
      latitude,
      longitude,
      type,
      description,
      imageUrl,
      createdBy,
      status = 'PENDING'
    } = await request.json();

    if (!latitude || !longitude || !type || !createdBy) {
      return NextResponse.json(
        { error: 'Latitude, longitude, type, and createdBy are required' },
        { status: 400 }
      );
    }

    // Check if creator exists
    const creator = await db.user.findUnique({
      where: { id: createdBy }
    });

    if (!creator) {
      return NextResponse.json(
        { error: 'Creator not found' },
        { status: 404 }
      );
    }

    // Auto-verify if user is a tracking volunteer
    let finalStatus = status;
    let verifiedBy = null;

    if (creator.role === 'VOLUNTEER') {
      const volunteerProfile = await db.volunteerProfile.findUnique({
        where: { userId: createdBy }
      });

      if (volunteerProfile && volunteerProfile.volunteerType === 'TRACKING' && volunteerProfile.isApproved) {
        finalStatus = 'CONFIRMED';
        verifiedBy = volunteerProfile.id;
      }
    }

    const pin = await db.pin.create({
      data: {
        latitude,
        longitude,
        type,
        description,
        imageUrl,
        status: finalStatus,
        createdBy,
        verifiedBy
      },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });

    return NextResponse.json({
      message: 'Pin created successfully',
      pin
    });

  } catch (error) {
    console.error('Error creating pin:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}