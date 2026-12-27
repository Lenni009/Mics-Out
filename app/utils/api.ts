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
