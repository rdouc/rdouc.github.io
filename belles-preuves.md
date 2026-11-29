# Quelques belles preuves

Sélection rédigée avec GitHub Copilot à partir des articles indiqués. Les preuves et références doivent être vérifiées.

### Preuve 1 — Minoration de $\sigma^2$ par les probabilités de maintien (Théorème 2.5, p. 8)

**Disponible à partir du :** 2026-11-28

**Source** : A. Brown, J. S. Rosenthal, Q. Zhou, *Markov Chain CLTs: Resolving Open Problems*, arXiv (fichier `04_Brown_Rosenthal_Zhou.pdf`).

**Notations communes.** $P$ est un noyau de Markov ergodique sur un espace polonais, de loi stationnaire $\pi$. $(X_n)$ est la chaîne stationnaire. $\Gamma(dx,dy)=\pi(dx)P(x,dy)$, $r(x)=P(x,\{x\})$, $S_n=\sum_{k<n}h(X_k)$ et $A_n=\operatorname{Var}_\pi(S_n)/n$.

**Énoncé.** Soit $P$ ergodique, $(X_n)$ stationnaire, $h\in L^1(\pi)$, et $S_n/\sqrt n\Rightarrow N(0,\sigma^2)$ avec $\sigma^2<\infty$. Alors $h=0$ $\pi$-p.p. sur $\{r=1\}$ et
$$\int_{\{r<1\}}h(x)^2\,\frac{r(x)}{1-r(x)}\,\pi(dx)\le\sigma^2 .$$
Aucune réversibilité ni hypothèse $h\in L^2(\pi)$ n'est requise.

**Preuve.** Prenons $u,d$ comme dans le résultat admis.

**Résultat admis dans les preuves 1 et 2 (Théorème 2.1 de l'article, p. 4–5).** Soit $h\in L^1(\pi)$ avec $S_n/\sqrt n\Rightarrow N(0,\sigma^2)$, $\sigma^2<\infty$. Alors $\pi(h)=0$ et il existe $u$ mesurable, finie, avec $P|u|<\infty$ $\pi$-p.p., telle que $d(x,y)=u(y)-Pu(x)\in L^2(\Gamma)$ et :
$$\|d\|_{L^2(\Gamma)}^2=\sigma^2,\qquad E[d(X_0,X_1)\mid X_0]=0,\qquad h(x)=d(x,y)+u(x)-u(y)\ \ \Gamma\text{-p.p.}$$
Je ne redémontre pas ce théorème : sa preuve passe par le Lemme 2.2 (opérateur de Neveu), lui-même renvoyé à l'annexe.

1. *Évaluation sur la diagonale.* L'ensemble $\{(x,x)\}$ a pour $\Gamma$-masse $\int r\,d\pi$. Pour $\pi$-presque tout $x$ tel que $r(x)>0$, la relation $h=d+u(x)-u(y)$ est donc vraie en $y=x$. Elle donne $h(x)=d(x,x)$, car $u(x)$ est fini.

2. *Moyenne conditionnelle nulle.* Comme $d\in L^2(\Gamma)$, pour $\pi$-presque tout $x$, $d(x,\cdot)\in L^2(P(x,\cdot))$, donc est intégrable. La condition $\int d(x,y)P(x,dy)=0$ s'écrit $r(x)d(x,x)+\int_{\mathcal X\setminus\{x\}}d(x,y)P(x,dy)=0$. D'où
$$\int_{\mathcal X\setminus\{x\}}d(x,y)\,P(x,dy)=-r(x)h(x).\tag{16}$$

3. *Cas $r(x)=1$.* Alors $P(x,\mathcal X\setminus\{x\})=0$, donc le membre de gauche de (16) est nul. Il vient $h(x)=0$.

4. *Cas $r(x)<1$.* La mesure $P(x,\cdot)$ donne la masse $1-r(x)$ à $\mathcal X\setminus\{x\}$. Par Cauchy–Schwarz sur cet ensemble,
$$r^2h^2=\Big(\int_{\mathcal X\setminus\{x\}}d\,dP\Big)^2\le(1-r)\int_{\mathcal X\setminus\{x\}}d^2\,dP .$$
Donc
$$\int d(x,y)^2P(x,dy)=r\,h^2+\int_{\mathcal X\setminus\{x\}}d^2\,dP\ \ge\ r h^2+\frac{r^2h^2}{1-r}=\frac{r\,h^2}{1-r}.$$
Cette borne est triviale si $r(x)=0$.

5. *Conclusion.* On intègre en $x$ contre $\pi$ sur $\{r<1\}$. Le membre de gauche est au plus $\|d\|^2_{L^2(\Gamma)}=\sigma^2$. $\square$

**Points délicats.** L'égalité $h(x)=d(x,x)$ n'est légitime que parce que la diagonale porte une masse $\Gamma$ strictement positive là où $r>0$. Une identité vraie $\Gamma$-p.p. peut en effet être évaluée sur un ensemble de masse positive. Le cas $r=1$ est un cas particulier (conclusion $h=0$). Le cas $r<1$ donne l'inégalité générale.

**Pourquoi c'est une belle preuve.** Une seule observation (les atomes de $P(x,\cdot)$ en $x$) transforme la décomposition martingale en une minoration explicite de la variance asymptotique. Le calcul est élémentaire : une identité sur la diagonale, puis Cauchy–Schwarz. La borne est la même que dans le cas réversible $L^2$, obtenue ici sans ces hypothèses.

### Preuve 2 — Variance des sommes paires sous réversibilité (Théorème 2.6, p. 8–9)

**Disponible à partir du :** 2026-11-28

**Source** : A. Brown, J. S. Rosenthal, Q. Zhou, *Markov Chain CLTs: Resolving Open Problems*, arXiv (fichier `04_Brown_Rosenthal_Zhou.pdf`).

**Notations communes.** $P$ est un noyau ergodique sur un espace polonais, de loi stationnaire $\pi$. $(X_n)$ est la chaîne stationnaire. $\Gamma(dx,dy)=\pi(dx)P(x,dy)$, $r(x)=P(x,\{x\})$, $S_n=\sum_{k<n}h(X_k)$ et $A_n=\operatorname{Var}_\pi(S_n)/n$.

**Énoncé.** Soit $P$ réversible et ergodique, $h\in L^1(\pi)$, avec $S_n/\sqrt n\Rightarrow N(0,\sigma^2)$ et $\sigma^2<\infty$. Alors
$$\sup_{n\ge1}\frac{\operatorname{Var}_\pi(S_{2n})}{2n}\le2\sigma^2,\qquad\lim_{n\to\infty}\frac{\operatorname{Var}_\pi(S_{2n})}{2n}=\sigma^2 .$$
On ne suppose pas $h\in L^2(\pi)$.

**Preuve.** Prenons $u,d$ comme dans le résultat admis.

**Résultat admis dans les preuves 1 et 2 (Théorème 2.1 de l'article, p. 4–5).** Soit $h\in L^1(\pi)$ avec $S_n/\sqrt n\Rightarrow N(0,\sigma^2)$, $\sigma^2<\infty$. Alors $\pi(h)=0$ et il existe $u$ mesurable, finie, avec $P|u|<\infty$ $\pi$-p.p., telle que $d(x,y)=u(y)-Pu(x)\in L^2(\Gamma)$ et :
$$\|d\|_{L^2(\Gamma)}^2=\sigma^2,\qquad E[d(X_0,X_1)\mid X_0]=0,\qquad h(x)=d(x,y)+u(x)-u(y)\ \ \Gamma\text{-p.p.}$$
Je ne redémontre pas ce théorème : sa preuve passe par le Lemme 2.2 (opérateur de Neveu), lui-même renvoyé à l'annexe.

1. *Symétrisation.* La réversibilité signifie que $\Gamma$ est symétrique. La relation $h(x)=d(x,y)+u(x)-u(y)$ est donc aussi vraie $\Gamma$-p.p. avec $x,y$ échangés : $h(y)=d(y,x)+u(y)-u(x)$. En additionnant, les termes en $u$ s'annulent :
$$h(x)+h(y)=d(x,y)+d(y,x)\quad\Gamma\text{-p.p.}$$
C'est le cœur de l'argument : la partie non $L^2$ de $h$ se compense entre observations voisines.

2. *Décomposition.* En regroupant les termes par paires,
$$S_{2n}=\sum_{k<n}[h(X_{2k})+h(X_{2k+1})]=\sqrt n\,(J_n+J_n^*),$$
avec
$$J_n=\tfrac1{\sqrt n}\sum_{k<n}d(X_{2k},X_{2k+1}),\qquad J_n^*=\tfrac1{\sqrt n}\sum_{k<n}d(X_{2k+1},X_{2k}).$$

3. *Comportement de $J_n$.* La suite $\xi_k=d(X_{2k},X_{2k+1})$ est stationnaire. Elle est ergodique, car la chaîne $(X_{2k})$ de noyau $P^2$ reste ergodique (le noyau $P$ est apériodique). C'est une différence de martingale pour la filtration $(\mathcal F_{2k+1})$, puisque $E[\xi_k\mid X_{2k}]=0$. Le TCL pour martingales (Lemme A.1 de l'article, Billingsley Thm 18.3) donne $J_n\Rightarrow N(0,\sigma^2)$. L'orthogonalité des accroissements donne $E[J_n^2]=\|d\|^2_{L^2(\Gamma)}=\sigma^2$.

4. *Uniforme intégrabilité.* On a $J_n^2\Rightarrow\sigma^2Z^2$ et $E[J_n^2]=\sigma^2=E[\sigma^2Z^2]$ (où $Z\sim N(0,1)$). Par Billingsley (Thm 3.6, cité par l'article), $(J_n^2)$ est uniformément intégrable.

5. *Le terme $J_n^*$.* Par réversibilité, $(X_0,\dots,X_{2n-1})$ a même loi que $(X_{2n-1},\dots,X_0)$. Cette inversion envoie $d(X_{2k},X_{2k+1})$ sur $d(X_{2m+1},X_{2m})$ avec $m=n-1-k$, donc $J_n^*$ a la même loi que $J_n$. Ainsi $E[(J_n^*)^2]=\sigma^2$ et $((J_n^*)^2)$ est uniformément intégrable.

6. *Borne.* Comme $\pi(h)=0$, $\operatorname{Var}(S_{2n})=E[S_{2n}^2]$. Avec $(a+b)^2\le2a^2+2b^2$ :
$$E[S_{2n}^2]\le2n\,(E[J_n^2]+E[(J_n^*)^2])=4n\sigma^2 .$$
D'où $\operatorname{Var}(S_{2n})/(2n)\le2\sigma^2$.

7. *Limite.* On a $S_{2n}^2/(2n)\le J_n^2+(J_n^*)^2$, qui est uniformément intégrable. Donc $S_{2n}^2/(2n)$ est uniformément intégrable. Par hypothèse, $S_{2n}/\sqrt{2n}\Rightarrow N(0,\sigma^2)$. Une suite uniformément intégrable qui converge en loi voit ses moments converger, donc $\operatorname{Var}(S_{2n})/(2n)\to\sigma^2$. $\square$

**Points délicats.** La finitude de $\operatorname{Var}(S_{2n})$ est elle-même une conclusion, car $h\notin L^2$ est permis. La réversibilité est utilisée deux fois : pour symétriser, et pour comparer $J_n^*$ à $J_n$.

**Pourquoi c'est une belle preuve.** On ne contrôle jamais $h$ individuellement. L'identité $h(x)+h(y)=d(x,y)+d(y,x)$ montre que seule la somme de deux termes consécutifs est de carré intégrable. La symétrie forward–backward (réversibilité) apparaît ainsi comme un outil de calcul. Le passage « convergence en loi + convergence des seconds moments $\Rightarrow$ uniforme intégrabilité » est élégant.

### Preuve 3 — Décomposition d'une fonction positive en sommes de carrés de polynômes trigonométriques (Lemme 4.2, énoncé p. 15, preuve annexe B.2 p. 21–22)

**Disponible à partir du :** 2026-11-28

**Source** : A. Brown, J. S. Rosenthal, Q. Zhou, *Markov Chain CLTs: Resolving Open Problems*, arXiv (fichier `04_Brown_Rosenthal_Zhou.pdf`).

**Énoncé.** Soit $f$ continue, paire, $2\pi$-périodique et strictement positive. Il existe des vecteurs réels finis $a^{(q)}=(a_{q,0},\dots,a_{q,\ell_q-1})$, $q\ge1$, tels que
$$f(\theta)=\sum_{q\ge1}\Big|\sum_{j<\ell_q}a_{q,j}e^{ij\theta}\Big|^2,\qquad\hat f(k)=\sum_{q\ge1}\sum_{j=0}^{\ell_q-1-k}a_{q,j}a_{q,j+k}\quad(k\ge0),$$
avec $\hat v(k)=\frac1{2\pi}\int_{-\pi}^{\pi}v(\theta)e^{-ik\theta}d\theta$. Le résultat admis ici est le théorème de Fejér (Lemme B.1) : si $v$ est continue, $M_Nv\to v$ uniformément, où $M_Nv=\sum_{|k|\le N}(1-\frac{|k|}{N+1})\hat v(k)e^{ik\cdot}$.

**Preuve.**

1. *Étape gloutonne.* On pose $r_0=f$ et on construit par récurrence des $r_m$ continues, paires, strictement positives. Supposons $r_{m-1}$ ainsi. Soit $s=\sqrt{r_{m-1}/2}$, continue, paire, de minimum $\mu>0$. Comme $s$ est paire et réelle, ses coefficients de Fourier sont réels et symétriques. Par Fejér, on choisit $n_m$ tel que $T_m:=M_{n_m}s$ vérifie $\|T_m-s\|_\infty<0{,}2\,\mu$. Cette tolérance est mon choix. Dans le texte extrait, la constante de la ligne correspondante est illisible, et ce choix suffit pour la suite. Alors $T_m$ est un polynôme trigonométrique pair à coefficients réels, et $0{,}8<T_m/s<1{,}2$, donc
$$T_m^2/r_{m-1}=(T_m/s)^2/2\in(0{,}32;0{,}72)\subset[\tfrac14,\tfrac34].$$

2. *Résidu.* Posons $r_m=r_{m-1}-T_m^2$. On a $\frac14r_{m-1}\le r_m\le\frac34r_{m-1}$. Ainsi $r_m$ est encore continue, paire, strictement positive, et $\|r_m\|_\infty\le(3/4)^m\|f\|_\infty$.

3. *Série uniformément convergente.* On a $f-\sum_{k\le m}T_k^2=r_m\to0$ uniformément. Donc $f=\sum_{m\ge1}T_m^2$ uniformément, avec $T_m(\theta)=\sum_{k=-d_m}^{d_m}c_{m,k}e^{ik\theta}$ et $c_{m,k}\in\mathbb R$.

4. *Passage aux polynômes ordinaires.* Posons $\Phi_m(z)=\sum_{k=-d_m}^{d_m}c_{m,k}z^{k+d_m}=\sum_{j<\ell_m}a_{m,j}z^j$, avec $\ell_m=2d_m+1$ et $a_{m,j}=c_{m,j-d_m}$. Alors $\Phi_m(e^{i\theta})=e^{id_m\theta}T_m(\theta)$, d'où $|\Phi_m(e^{i\theta})|^2=T_m(\theta)^2$ et la première formule.

5. *Coefficients de Fourier.* On développe $|\Phi_m|^2=\sum_{j,j'}a_ja_{j'}e^{i(j-j')\theta}$. Le coefficient de $e^{ik\theta}$, $k\ge0$, est $\sum_{j'}a_{j'+k}a_{j'}$ (somme finie). La convergence uniforme permet d'intégrer terme à terme, ce qui donne la seconde formule. Enfin, $\hat f(0)<\infty$ car $f$ est continue. $\square$

**Points délicats.** La positivité *stricte* est indispensable pour que $\min s>0$ et que le résidu reste strictement positif. La parité garantit des coefficients réels, qui seront les poids de la fonction $h$ du Théorème 4.1.

**Pourquoi c'est une belle preuve.** C'est une approximation gloutonne : à chaque pas, on retire environ la moitié du résidu, avec un contrôle uniforme et une décroissance géométrique. Le noyau de Fejér, positif, fournit à la fois la régularité et le contrôle sur $T_m$. Le résultat transforme un fait d'analyse de Fourier (« une fonction positive est une somme de $|\text{polynôme}|^2$ ») en un dictionnaire entre coefficients de Fourier et autocovariances d'excursions finies.

### Preuve 4 — Une chaîne réversible qui satisfait la condition de Roberts mais où $B$ est indéfini (Théorème 3.6, p. 13–14)

**Disponible à partir du :** 2026-11-28

**Source** : A. Brown, J. S. Rosenthal, Q. Zhou, *Markov Chain CLTs: Resolving Open Problems*, arXiv (fichier `04_Brown_Rosenthal_Zhou.pdf`).

**Notations communes.** $P$ est un noyau ergodique sur un espace polonais, de loi stationnaire $\pi$. $(X_n)$ est la chaîne stationnaire. $\Gamma(dx,dy)=\pi(dx)P(x,dy)$, $r(x)=P(x,\{x\})$, $S_n=\sum_{k<n}h(X_k)$ et $A_n=\operatorname{Var}_\pi(S_n)/n$.

**Énoncé.** Soit $w_k\in(0,\infty)$ et $r_k\in[0,1)$ pour $k\ge1$. Il existe une chaîne réversible, irréductible, apériodique, récurrente positive sur un espace dénombrable, et $h\in L^1(\pi)\setminus L^2(\pi)$ centrée, telles que :

- $E_\pi[h(X_0)^2r(X_0)^n]=\sum_kw_kr_k^n$ pour tout $n\ge1$ ;
- $A=\infty$ ;
- $B$ est indéfini.

Si $\sum_kw_kr_k<\infty$, alors $\gamma_1=-\infty$. Le cas particulier $w_k=2^{-k}$, $r_k=1-4^{-k}$ satisfait la condition de Roberts $nE_\pi[h(X_0)^2r(X_0)^n]\to\infty$.

**Preuve.**

1. *Construction.* L'espace d'états est $\{0\}\cup\{o_{k,\varepsilon},s_{k,\varepsilon}:k\ge1,\varepsilon=\pm1\}$. Les $o$ sont « oscillants » et les $s$ « collants ». On pose $a_k=2^k(1+w_k)$ et
$$\pi(o_{k,\varepsilon})=\tfrac{4^{-k}}2,\qquad\pi(s_{k,\varepsilon})=\tfrac{w_k}{2a_k^2},\qquad\pi(0)=\tfrac23-\sum_k\tfrac{w_k}{a_k^2}.$$
Les transitions sont $P(o_{k,\varepsilon},o_{k,-\varepsilon})=P(o_{k,\varepsilon},0)=\frac12$, $P(s_{k,\varepsilon},s_{k,\varepsilon})=r_k$ et $P(s_{k,\varepsilon},0)=1-r_k$. Depuis $0$, on pose $P(0,x)=\pi(x)P(x,0)/\pi(0)$ pour $x\ne0$ et $P(0,0)=1-\sum_{x\ne0}P(0,x)$.

2. *Mesure de probabilité.* On a $\sum_k4^{-k}=\frac13$, donc $\pi(0)+\sum_k4^{-k}+\sum_kw_k/a_k^2=\frac23+\frac13=1$. Comme $w/(1+w)^2\le\frac14$, on a $w_k/a_k^2\le4^{-k}/4$, donc $\sum_kw_k/a_k^2\le\frac1{12}$ et $\pi(0)\ge\frac7{12}>\frac12$.

3. *Bonne définition, réversibilité, propriétés de la chaîne.* On a $\sum_{x\ne0}\pi(x)P(x,0)\le1-\pi(0)<\pi(0)$, donc $P(0,0)>0$. L'équilibre détaillé vaut par construction entre $0$ et les autres états. Entre $o_{k,\varepsilon}$ et $o_{k,-\varepsilon}$, les masses et les probabilités sont égales dans les deux sens. Il n'y a pas d'autre transition, sauf des boucles. La chaîne est donc $\pi$-réversible, $\pi$ est stationnaire, et la chaîne est irréductible (tout état atteint $0$ et $0$ atteint tout état), récurrente positive, et apériodique car $P(0,0)>0$.

4. *La fonction $h$.* On pose $h(0)=0$, $h(o_{k,\varepsilon})=\varepsilon2^k$ et $h(s_{k,\varepsilon})=\varepsilon a_k$. La symétrie en $\varepsilon$ donne $\pi(h)=0$. De plus
$$\pi(|h|)=\sum_k2^{-k}+\sum_k\frac{w_k}{a_k}\le2,\qquad\pi(h^2)=\sum_k(1+w_k)=\infty .$$
Donc $h\in L^1\setminus L^2$.

5. *Formule (21).* On a $h(x)^2r(x)^n>0$ seulement sur les états collants : $r(o)=0$ et $h(0)=0$. Alors
$$E_\pi[h^2r^n]=\sum_{k,\varepsilon}\frac{w_k}{2a_k^2}a_k^2r_k^n=\sum_kw_kr_k^n.$$

6. *$A=\infty$.* Pour $n\ge2$, considérons les trajectoires $(o_{k,\varepsilon},0,\dots,0)$, de probabilité $\pi(o_{k,\varepsilon})\cdot\frac12\cdot P(0,0)^{n-2}$. Sur elles $S_n=h(o_{k,\varepsilon})$. Donc
$$E[S_n^2]\ge\tfrac12P(0,0)^{n-2}\sum_{k,\varepsilon}\pi(o_{k,\varepsilon})h(o_{k,\varepsilon})^2=\tfrac12P(0,0)^{n-2}\sum_k1=\infty .$$
Ainsi $A_n=\infty$ pour tout $n\ge2$, donc $A=\infty$.

7. *$B$ indéfini.* Posons $Y=h(X_0)h(X_1)$. Il faut deux états non-hub. Les transitions non nulles sont les bascules $o_{k,\varepsilon}\to o_{k,-\varepsilon}$, avec $Y=-4^k$, et les maintiens $s\to s$, avec $Y=a_k^2$. Ainsi
$$E[Y^-]=\sum_{k,\varepsilon}\frac{4^{-k}}2\cdot\frac12\cdot4^k=\sum_k\frac12=\infty,\qquad E[Y^+]=\sum_k w_kr_k .$$
Si $\sum_kw_kr_k<\infty$, alors $\gamma_1=-\infty$ et $\gamma_0=\infty$, donc $B_m$ contient la forme $\infty-\infty$ et $B$ est indéfini. Si $\sum_kw_kr_k=\infty$, alors $\gamma_1$ lui-même est indéfini.

8. *Condition de Roberts pour $w_k=2^{-k}$, $r_k=1-4^{-k}$.* Ici $\sum_kw_kr_k<\infty$. Posons $K_n=\lceil\log_4(2n)\rceil$. Pour $k\ge K_n$, $n4^{-k}\le\frac12$ et l'inégalité de Bernoulli donne $(1-4^{-k})^n\ge1-n4^{-k}\ge\frac12$. Donc
$$E_\pi[h^2r^n]=\sum_k2^{-k}(1-4^{-k})^n\ge\tfrac12\sum_{k\ge K_n}2^{-k}=2^{-K_n}>\frac1{2\sqrt{2n}},$$
car $K_n<\log_4(2n)+1$. D'où $nE_\pi[h^2r^n]\ge\sqrt n/(2\sqrt2)\to\infty$. De plus, $E_\pi[h^2r^n]\le\sum_kw_k<\infty$ pour tout $n$. $\square$

**Points délicats.** Les deux familles d'états ont des rôles séparés. Les oscillants fournissent le moment d'ordre 2 infini et le produit négatif d'ordre 1. Les collants satisfont la condition de Roberts tout en ayant un second moment fini. Les paramètres sont choisis pour qu'ils n'interfèrent pas. Le cas général (poids arbitraires) est distingué du cas particulier explicite, où l'on vérifie réellement la condition de Roberts.

**Pourquoi c'est une belle preuve.** C'est un contre-exemple modulaire : chaque phénomène (variance infinie, $\infty-\infty$ dans $B$, divergence de Roberts) est isolé dans une famille d'états. On vérifie tout par des calculs explicites. La structure en étoile autour d'un hub rend la réversibilité automatique, et l'on contrôle simultanément $A$, $B$ et la condition de Roberts avec des estimations élémentaires.

**Remarque sur le choix.** Je n'ai pas retenu les preuves du Théorème 2.1 et du Théorème 4.1 (équivalence TCL–équation de Poisson, et réalisation d'une fonction de Fourier comme autocovariances). Elles dépendent de résultats admis plus lourds (Neveu) ou de calculs trop longs pour une reconstruction complète ici.

