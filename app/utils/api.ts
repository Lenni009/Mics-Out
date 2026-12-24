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
