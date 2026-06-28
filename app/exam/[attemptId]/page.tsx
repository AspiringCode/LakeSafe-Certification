import { ExamRunner } from "./ExamRunner";

export default async function AttemptPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await params;
  return <ExamRunner attemptId={attemptId} />;
}
