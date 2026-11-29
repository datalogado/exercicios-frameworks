<script setup>
  let nome = "hugo";
  let idade = "21";
  let avp1 = 6;
  let avp2 = 9;
</script>

<template>
  <p>{{ 'Olá, ' + nome + ' você tem ' + idade + ' anos.' }}</p>
  <br>
  <p>{{ 'Sua média é: ' + (avp1 + avp2) / 2}}</p>
</template>