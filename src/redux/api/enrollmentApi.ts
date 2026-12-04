import { baseApi } from "./baseApi";

export interface EnrollmentInitiateRequest {
  batchId: string;
}

export interface GrantAccessRequest {
  email: string;
  courseId: string;
  batchId: string;
  reason: string;
}

export interface EnrollmentResponse {
  _id: string;
  enrollmentId?: string;
  studentId?: string;
  userId: string;
  student?: {
    _id?: string;
    name?: string;
    email?: string;
    phone?: string;
    address?: string | null;
  };
  batchId: {
    _id: string;
    title: string;
    courseId: {
      _id: string;
      title: string;
      slug?: string;
      thumbnailImage?: string;
      category?: string;
      level?: string;
    };
  };
  status: 'pending' | 'payment-pending' | 'active' | 'completed' | 'suspended' | 'refunded' | 'payment-failed' | 'expired';
  accessType?: 'standard' | 'special';
  enrolledAt?: Date;
  // Lifetime access - no expiry field
  paymentId?: string;
  certificateId?: string;
  certificateIssued: boolean;
  completedAt?: Date;
  progress?: {
    totalModules: number;
    completedModules: number;
    overallProgress: number;
  };
  completedLessons?: string[];
  watchedVideos?: string[];
  quizScore?: number;
  course?: {
    _id?: string;
    title: string;
    slug?: string;
    totalLessons?: number;
  };
  batch?: {
    _id?: string;
    title: string;
  };
  courseId?: {
    _id?: string;
    title?: string;
    slug?: string;
  };
  isCertificateAvailable?: boolean;
  latestPaymentStatus?: string | null;
  latestPaymentExpiresAt?: string | null;
  latestPaymentTransactionId?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface SpecialAccessEnrollment {
  _id: string;
  enrollmentId?: string;
  status: string;
  accessType?: 'standard' | 'special';
  createdAt: string;
  enrolledAt?: string;
  userId?: {
    _id: string;
    name?: string;
    email?: string;
    status?: string;
    studentId?: string;
  };
  batchId?: {
    _id: string;
    title?: string;
    courseId?: {
      _id: string;
      title?: string;
    } | string;
  };
}

const enrollmentApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (build) => ({
    // Initiate enrollment
    initiateEnrollment: build.mutation<unknown, EnrollmentInitiateRequest>({
      query: (data) => ({
        url: "/enrollments",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["CourseEnrollments"],
    }),

    // Get my enrollments
    getEnrollments: build.query<{ data: EnrollmentResponse[] }, void>({
      query: () => ({
        url: "/enrollments/me",
      }),
      providesTags: ["CourseEnrollments"],
    }),

    // Get my enrollments (with filters)
    getMyEnrollments: build.query<{ data: EnrollmentResponse[] }, { status?: string }>({
      query: (params) => ({
        url: "/enrollments/me",
        params,
      }),
      providesTags: ["CourseEnrollments"],
    }),

    // Get enrollment details
    getEnrollmentDetails: build.query<{ data: EnrollmentResponse }, string>({
      query: (id) => ({
        url: `/enrollments/${id}`,
      }),
      providesTags: ["CourseEnrollments"],
    }),

    // Admin: Get all enrollments (supports search, pagination, sorting)
    getAllEnrollments: build.query<{ data: EnrollmentResponse[]; meta?: { total: number; page: number; limit: number; totalPages: number } }, { status?: string; page?: number; limit?: number; search?: string; courseId?: string; batchId?: string; sortBy?: string; sortOrder?: string }>({
      query: (params) => {
        let cleaned = params
          ? Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== null))
          : undefined;
        if (cleaned && Object.keys(cleaned).length === 0) cleaned = undefined;
        return {
          url: "/enrollments",
          params: cleaned,
        };
      },
      providesTags: ["CourseEnrollments"],
    }),

    // Admin: Get special access enrollments
    getSpecialAccessEnrollments: build.query<
      { data: SpecialAccessEnrollment[]; meta?: { total: number; page: number; limit: number; totalPages: number } },
      { page?: number; limit?: number; search?: string } | void
    >({
      query: (params) => ({
        url: "/enrollments/special-access",
        params: params || undefined,
      }),
      providesTags: ["SpecialAccessEnrollments"],
    }),

    // Admin: Update enrollment status
    // Server expects PUT, not PATCH
    updateEnrollmentStatus: build.mutation<unknown, { id: string; status: string; reason?: string }>({
      query: ({ id, status, reason }) => ({
        url: `/enrollments/${id}/status`,
        method: "PUT",
        body: reason === undefined ? { status } : { status, reason },
      }),
      invalidatesTags: ["CourseEnrollments", "Students", "Dashboard"],
    }),

    // Manual enrollment (e.g., bank/phone transfer)
    enrollStudentManual: build.mutation<unknown, { batchId: string; paymentData: unknown }>({
      query: (data) => ({
        url: "/enrollments/manual",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["CourseEnrollments"],
    }),

    // Admin: Grant course access to a student by email
    grantAccessByEmail: build.mutation<unknown, GrantAccessRequest>({
      query: (data) => ({
        url: "/enrollments/grant-access",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["CourseEnrollments", "SpecialAccessEnrollments"],
    }),
  }),
});

export const {
  useInitiateEnrollmentMutation,
  useGetEnrollmentsQuery,
  useGetMyEnrollmentsQuery,
  useGetEnrollmentDetailsQuery,
  useGetAllEnrollmentsQuery,
  useGetSpecialAccessEnrollmentsQuery,
  useUpdateEnrollmentStatusMutation,
  useEnrollStudentManualMutation,
  useGrantAccessByEmailMutation,
} = enrollmentApi;
