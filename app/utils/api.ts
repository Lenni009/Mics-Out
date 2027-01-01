export async function submitVote(voteId: number, voteOption: number) {
  await $fetch(`/api/vote/${voteId}`, {
    method: 'POST',
    body: { voteOption },
  });
}

export async function getVoteData() {
  const { data, refresh } = await useFetch(`/api/vote`);

  return { data, refresh };
}

export async function getSpecificVoteData(voteId: number) {
  const { data } = await useFetch(`/api/vote/${voteId}`);
  return { data };
}

export async function getSpecificVoteResult(voteId: number) {
  const { data } = await useFetch(`/api/vote/result/${voteId}`);
  return { data };
}

export async function getAllVoteData() {
  const { data, refresh } = await useFetch('/api/admin/votes');
  return { data, refresh };
}

export async function createVote(question: string) {
  await $fetch('/api/admin/vote', {
    method: 'POST',
    body: { question },
  });
}

export async function createVoteOptions(voteId: number, options: { optionText: string; optionImage: string | null }[]) {
  await $fetch(`/api/admin/${voteId}/option`, {
    method: 'POST',
    body: options,
  });
}

export async function deleteVote(voteId: number) {
  await $fetch(`/api/admin/${voteId}/vote`, {
    method: 'DELETE',
  });
}

export async function deleteVoteOptions(optionIds: number[]) {
  await $fetch(`/api/admin/option`, {
    method: 'DELETE',
    body: optionIds,
  });
}

export async function updateVoteStatus(voteId: number, isOpen: boolean, showResult: boolean) {
  await $fetch(`/api/admin/${voteId}/status`, {
    method: 'PATCH',
    body: { isOpen, showResult },
  });
}

export async function updateVote(voteId: number, question: string) {
  await $fetch(`/api/admin/${voteId}/vote`, {
    method: 'PATCH',
    body: { question },
  });
}

export async function updateVoteOptions(
  options: { optionId: number; optionText: string; optionImage: string | null }[],
) {
  await $fetch(`/api/admin/option`, {
    method: 'PATCH',
    body: options,
  });
}
