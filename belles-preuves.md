## Some beautiful proofs to discover every day

This selection was written with GitHub Copilot based on the cited articles. The proofs and references should be verified. The idea behind *One Day, One Proof* is to use AI to encourage us to think independently, without relying on it. Using AI to become independent of AI! The proofs do not necessarily concern the most important results in the papers, but they are beautiful, elegant, or surprising. Of course, the papers contain many other treasures, and I invite you to read them and reflect on them for yourself.

### Proof 1 — Lower bound on $\sigma^2$ from holding probabilities (Theorem 2.5, p. 8)

**Available from:** 2026-11-28

**Source:** A. Brown, J. S. Rosenthal, Q. Zhou, *Markov Chain CLTs: Resolving Open Problems*, arXiv (file `04_Brown_Rosenthal_Zhou.pdf`).

**Common notation.** $P$ is an ergodic Markov kernel on a Polish space, with stationary distribution $\pi$. $(X_n)$ is the stationary chain. $\Gamma(dx,dy)=\pi(dx)P(x,dy)$, $r(x)=P(x,\{x\})$, $S_n=\sum_{k<n}h(X_k)$, and $A_n=\operatorname{Var}_\pi(S_n)/n$.

**Statement.** Let $P$ be ergodic, let $(X_n)$ be stationary, let $h\in L^1(\pi)$, and suppose $S_n/\sqrt n\Rightarrow N(0,\sigma^2)$ with $\sigma^2<\infty$. Then $h=0$ $\pi$-almost everywhere on $\{r=1\}$, and
$$\int_{\{r<1\}}h(x)^2\,\frac{r(x)}{1-r(x)}\,\pi(dx)\le\sigma^2 .$$
Neither reversibility nor the assumption $h\in L^2(\pi)$ is required.

**Admitted result in Proofs 1 and 2 (Theorem 2.1 of the article, pp. 4–5).** Let $h\in L^1(\pi)$ with $S_n/\sqrt n\Rightarrow N(0,\sigma^2)$, $\sigma^2<\infty$. Then $\pi(h)=0$, and there exists a finite measurable $u$, with $P|u|<\infty$ $\pi$-almost everywhere, such that $d(x,y)=u(y)-Pu(x)\in L^2(\Gamma)$ and:
$$\|d\|_{L^2(\Gamma)}^2=\sigma^2,\qquad E[d(X_0,X_1)\mid X_0]=0,\qquad h(x)=d(x,y)+u(x)-u(y)\ \ \Gamma\text{-a.e.}$$
I do not reprove this theorem: its proof uses Lemma 2.2 (Neveu's operator), which in turn refers to the appendix.

**Proof.** Take $u,d$ as in the assumed result.

1. *Evaluation on the diagonal.* The set $\{(x,x)\}$ has $\Gamma$-measure $\int r\,d\pi$. Thus, for $\pi$-almost every $x$ with $r(x)>0$, the relation $h=d+u(x)-u(y)$ holds at $y=x$. It gives $h(x)=d(x,x)$, since $u(x)$ is finite.

2. *Zero conditional mean.* Since $d\in L^2(\Gamma)$, for $\pi$-almost every $x$, $d(x,\cdot)\in L^2(P(x,\cdot))$ and is therefore integrable. The condition $\int d(x,y)P(x,dy)=0$ can be written as $r(x)d(x,x)+\int_{\mathcal X\setminus\{x\}}d(x,y)P(x,dy)=0$. Hence
$$\int_{\mathcal X\setminus\{x\}}d(x,y)\,P(x,dy)=-r(x)h(x).\tag{16}$$

3. *Case $r(x)=1$.* Then $P(x,\mathcal X\setminus\{x\})=0$, so the left-hand side of (16) is zero. It follows that $h(x)=0$.

4. *Case $r(x)<1$.* The measure $P(x,\cdot)$ assigns mass $1-r(x)$ to $\mathcal X\setminus\{x\}$. By Cauchy–Schwarz on this set,
$$r^2h^2=\Big(\int_{\mathcal X\setminus\{x\}}d\,dP\Big)^2\le(1-r)\int_{\mathcal X\setminus\{x\}}d^2\,dP .$$
Thus
$$\int d(x,y)^2P(x,dy)=r\,h^2+\int_{\mathcal X\setminus\{x\}}d^2\,dP\ \ge\ r h^2+\frac{r^2h^2}{1-r}=\frac{r\,h^2}{1-r}.$$
This bound is trivial if $r(x)=0$.

5. *Conclusion.* Integrate in $x$ against $\pi$ over $\{r<1\}$. The left-hand side is at most $\|d\|^2_{L^2(\Gamma)}=\sigma^2$. $\square$

**Subtle points.** The equality $h(x)=d(x,x)$ is justified only because the diagonal has strictly positive $\Gamma$-mass wherever $r>0$. An identity holding $\Gamma$-almost everywhere can indeed be evaluated on a set of positive measure. The case $r=1$ is a special case (giving $h=0$); the case $r<1$ yields the general inequality.

**Why this is a beautiful proof.** A single observation (the atoms of $P(x,\cdot)$ at $x$) turns the martingale decomposition into an explicit lower bound on the asymptotic variance. The calculation is elementary: an identity on the diagonal, followed by Cauchy–Schwarz. The bound is the same as in the reversible $L^2$ case, but is obtained here without those assumptions.

### Proof 2 — Variance of even partial sums under reversibility (Theorem 2.6, pp. 8–9)

**Available from:** 2026-11-28

**Source:** A. Brown, J. S. Rosenthal, Q. Zhou, *Markov Chain CLTs: Resolving Open Problems*, arXiv (file `04_Brown_Rosenthal_Zhou.pdf`).

**Common notation.** $P$ is an ergodic kernel on a Polish space, with stationary distribution $\pi$. $(X_n)$ is the stationary chain. $\Gamma(dx,dy)=\pi(dx)P(x,dy)$, $r(x)=P(x,\{x\})$, $S_n=\sum_{k<n}h(X_k)$, and $A_n=\operatorname{Var}_\pi(S_n)/n$.

**Statement.** Let $P$ be reversible and ergodic, let $h\in L^1(\pi)$, and suppose $S_n/\sqrt n\Rightarrow N(0,\sigma^2)$ with $\sigma^2<\infty$. Then
$$\sup_{n\ge1}\frac{\operatorname{Var}_\pi(S_{2n})}{2n}\le2\sigma^2,\qquad\lim_{n\to\infty}\frac{\operatorname{Var}_\pi(S_{2n})}{2n}=\sigma^2 .$$
We do not assume $h\in L^2(\pi)$.

**Admitted result in Proofs 1 and 2 (Theorem 2.1 of the article, pp. 4–5).** Let $h\in L^1(\pi)$ with $S_n/\sqrt n\Rightarrow N(0,\sigma^2)$, $\sigma^2<\infty$. Then $\pi(h)=0$, and there exists a finite measurable $u$, with $P|u|<\infty$ $\pi$-almost everywhere, such that $d(x,y)=u(y)-Pu(x)\in L^2(\Gamma)$ and:
$$\|d\|_{L^2(\Gamma)}^2=\sigma^2,\qquad E[d(X_0,X_1)\mid X_0]=0,\qquad h(x)=d(x,y)+u(x)-u(y)\ \ \Gamma\text{-a.e.}$$
I do not reprove this theorem: its proof uses Lemma 2.2 (Neveu's operator), which in turn refers to the appendix.

**Results assumed for this proof.** We may use the martingale CLT (Lemma A.1 of the article): if $(D_k)$ is a stationary and ergodic sequence of square-integrable martingale differences with respect to its natural filtration, then
$$\frac1{\sqrt n}\sum_{k=1}^n D_k\Rightarrow N(0,E[D_1^2]).$$
We may also use the uniform integrability criterion cited in the article: if $Y_n\ge0$, $Y_n\Rightarrow Y$, and $E[Y_n]\to E[Y]<\infty$, then $(Y_n)$ is uniformly integrable.

**Proof.** Take $u,d$ as in the assumed result.

1. *Symmetrization.* Reversibility means that $\Gamma$ is symmetric. Thus the relation $h(x)=d(x,y)+u(x)-u(y)$ also holds $\Gamma$-almost everywhere with $x,y$ exchanged: $h(y)=d(y,x)+u(y)-u(x)$. Adding the two equations cancels the $u$ terms:
$$h(x)+h(y)=d(x,y)+d(y,x)\quad\Gamma\text{-a.e.}$$
This is the heart of the argument: the part of $h$ that is not in $L^2$ cancels between neighboring observations.

2. *Decomposition.* Grouping the terms into pairs,
$$S_{2n}=\sum_{k<n}[h(X_{2k})+h(X_{2k+1})]=\sqrt n\,(J_n+J_n^*),$$
with
$$J_n=\tfrac1{\sqrt n}\sum_{k<n}d(X_{2k},X_{2k+1}),\qquad J_n^*=\tfrac1{\sqrt n}\sum_{k<n}d(X_{2k+1},X_{2k}).$$

3. *Behavior of $J_n$.* The sequence $\xi_k=d(X_{2k},X_{2k+1})$ is stationary. It is ergodic because the chain $(X_{2k})$ with kernel $P^2$ remains ergodic (the kernel $P$ is aperiodic). It is a martingale difference for the filtration $(\mathcal F_{2k+1})$, since $E[\xi_k\mid X_{2k}]=0$. The martingale CLT (Lemma A.1 of the article, Billingsley Theorem 18.3) gives $J_n\Rightarrow N(0,\sigma^2)$. Orthogonality of the increments gives $E[J_n^2]=\|d\|^2_{L^2(\Gamma)}=\sigma^2$.

4. *Uniform integrability.* We have $J_n^2\Rightarrow\sigma^2Z^2$ and $E[J_n^2]=\sigma^2=E[\sigma^2Z^2]$ (where $Z\sim N(0,1)$). By Billingsley (Theorem 3.6, cited in the article), $(J_n^2)$ is uniformly integrable.

5. *The term $J_n^*$.* By reversibility, $(X_0,\dots,X_{2n-1})$ has the same distribution as $(X_{2n-1},\dots,X_0)$. This reversal maps $d(X_{2k},X_{2k+1})$ to $d(X_{2m+1},X_{2m})$ with $m=n-1-k$, so $J_n^*$ has the same distribution as $J_n$. Thus $E[(J_n^*)^2]=\sigma^2$ and $((J_n^*)^2)$ is uniformly integrable.

6. *Bound.* Since $\pi(h)=0$, $\operatorname{Var}(S_{2n})=E[S_{2n}^2]$. Using $(a+b)^2\le2a^2+2b^2$:
$$E[S_{2n}^2]\le2n\,(E[J_n^2]+E[(J_n^*)^2])=4n\sigma^2 .$$
Hence $\operatorname{Var}(S_{2n})/(2n)\le2\sigma^2$.

7. *Limit.* We have $S_{2n}^2/(2n)\le J_n^2+(J_n^*)^2$, which is uniformly integrable. Therefore $S_{2n}^2/(2n)$ is uniformly integrable. By assumption, $S_{2n}/\sqrt{2n}\Rightarrow N(0,\sigma^2)$. The moments of a uniformly integrable sequence that converges in distribution converge, so $\operatorname{Var}(S_{2n})/(2n)\to\sigma^2$. $\square$

**Subtle points.** The finiteness of $\operatorname{Var}(S_{2n})$ is itself a conclusion, since $h\notin L^2$ is allowed. Reversibility is used twice: to symmetrize and to compare $J_n^*$ with $J_n$.

**Why this is a beautiful proof.** We never control $h$ individually. The identity $h(x)+h(y)=d(x,y)+d(y,x)$ shows that only the sum of two consecutive terms is square-integrable. Forward–backward symmetry (reversibility) thus becomes a computational tool. The passage from “convergence in distribution + convergence of second moments $\Rightarrow$ uniform integrability” is elegant.

### Proof 3 — Decomposing a positive function into sums of squares of trigonometric polynomials (Lemma 4.2, statement p. 15, proof in Appendix B.2 pp. 21–22)

**Available from:** 2026-11-28

**Source:** A. Brown, J. S. Rosenthal, Q. Zhou, *Markov Chain CLTs: Resolving Open Problems*, arXiv (file `04_Brown_Rosenthal_Zhou.pdf`).

**Statement.** Let $f$ be continuous, even, $2\pi$-periodic, and strictly positive. There exist finite real vectors $a^{(q)}=(a_{q,0},\dots,a_{q,\ell_q-1})$, $q\ge1$, such that
$$f(\theta)=\sum_{q\ge1}\Big|\sum_{j<\ell_q}a_{q,j}e^{ij\theta}\Big|^2,\qquad\hat f(k)=\sum_{q\ge1}\sum_{j=0}^{\ell_q-1-k}a_{q,j}a_{q,j+k}\quad(k\ge0),$$
where $\hat v(k)=\frac1{2\pi}\int_{-\pi}^{\pi}v(\theta)e^{-ik\theta}d\theta$. The result assumed here is Fejér's theorem (Lemma B.1): if $v$ is continuous, then $M_Nv\to v$ uniformly, where $M_Nv=\sum_{|k|\le N}(1-\frac{|k|}{N+1})\hat v(k)e^{ik\cdot}$.

**Proof.**

1. *Greedy step.* Set $r_0=f$ and recursively construct continuous, even, strictly positive functions $r_m$. Suppose $r_{m-1}$ has these properties. Let $s=\sqrt{r_{m-1}/2}$, a continuous, even function with minimum $\mu>0$. Since $s$ is real and even, its Fourier coefficients are real and symmetric. By Fejér's theorem, choose $n_m$ such that $T_m:=M_{n_m}s$ satisfies $\|T_m-s\|_\infty<0{,}2\,\mu$. This tolerance is my choice. In the extracted text, the constant on the corresponding line is illegible, and this choice suffices for what follows. Then $T_m$ is an even trigonometric polynomial with real coefficients, and $0{,}8<T_m/s<1{,}2$, so
$$T_m^2/r_{m-1}=(T_m/s)^2/2\in(0{,}32;0{,}72)\subset[\tfrac14,\tfrac34].$$

2. *Residual.* Set $r_m=r_{m-1}-T_m^2$. We have $\frac14r_{m-1}\le r_m\le\frac34r_{m-1}$. Thus $r_m$ remains continuous, even, and strictly positive, and $\|r_m\|_\infty\le(3/4)^m\|f\|_\infty$.

3. *Uniformly convergent series.* We have $f-\sum_{k\le m}T_k^2=r_m\to0$ uniformly. Hence $f=\sum_{m\ge1}T_m^2$ uniformly, with $T_m(\theta)=\sum_{k=-d_m}^{d_m}c_{m,k}e^{ik\theta}$ and $c_{m,k}\in\mathbb R$.

4. *Passing to ordinary polynomials.* Set $\Phi_m(z)=\sum_{k=-d_m}^{d_m}c_{m,k}z^{k+d_m}=\sum_{j<\ell_m}a_{m,j}z^j$, with $\ell_m=2d_m+1$ and $a_{m,j}=c_{m,j-d_m}$. Then $\Phi_m(e^{i\theta})=e^{id_m\theta}T_m(\theta)$, so $|\Phi_m(e^{i\theta})|^2=T_m(\theta)^2$, giving the first formula.

5. *Fourier coefficients.* Expand $|\Phi_m|^2=\sum_{j,j'}a_ja_{j'}e^{i(j-j')\theta}$. The coefficient of $e^{ik\theta}$, $k\ge0$, is $\sum_{j'}a_{j'+k}a_{j'}$ (a finite sum). Uniform convergence allows term-by-term integration, yielding the second formula. Finally, $\hat f(0)<\infty$ because $f$ is continuous. $\square$

**Subtle points.** *Strict* positivity is essential to ensure that $\min s>0$ and that the residual remains strictly positive. Evenness guarantees real coefficients, which will be the weights of the function $h$ in Theorem 4.1.

**Why this is a beautiful proof.** This is a greedy approximation: at each step, roughly half of the residual is removed, with uniform control and geometric decay. The positive Fejér kernel provides both regularity and control over $T_m$. The result turns a fact from Fourier analysis (“a positive function is a sum of $|\text{polynomial}|^2$ terms”) into a dictionary between Fourier coefficients and autocovariances of finite excursions.

### Proof 4 — A reversible chain satisfying the Roberts condition for which $B$ is undefined (Theorem 3.6, pp. 13–14)

**Available from:** 2026-11-28

**Source:** A. Brown, J. S. Rosenthal, Q. Zhou, *Markov Chain CLTs: Resolving Open Problems*, arXiv (file `04_Brown_Rosenthal_Zhou.pdf`).

**Common notation.** $P$ is an ergodic kernel on a Polish space, with stationary distribution $\pi$. $(X_n)$ is the stationary chain. $\Gamma(dx,dy)=\pi(dx)P(x,dy)$, $r(x)=P(x,\{x\})$, $S_n=\sum_{k<n}h(X_k)$, and $A_n=\operatorname{Var}_\pi(S_n)/n$.

**Statement.** Let $w_k\in(0,\infty)$ and $r_k\in[0,1)$ for $k\ge1$. There exists a reversible, irreducible, aperiodic, positive recurrent chain on a countable space, and a centered $h\in L^1(\pi)\setminus L^2(\pi)$, such that:

- $E_\pi[h(X_0)^2r(X_0)^n]=\sum_kw_kr_k^n$ for every $n\ge1$;
- $A=\infty$ ;
- $B$ is undefined.

If $\sum_kw_kr_k<\infty$, then $\gamma_1=-\infty$. The special case $w_k=2^{-k}$, $r_k=1-4^{-k}$ satisfies the Roberts condition $nE_\pi[h(X_0)^2r(X_0)^n]\to\infty$.

**Proof.**

1. *Construction.* The state space is $\{0\}\cup\{o_{k,\varepsilon},s_{k,\varepsilon}:k\ge1,\varepsilon=\pm1\}$. The $o$ states are “oscillating” and the $s$ states are “sticky.” Set $a_k=2^k(1+w_k)$ and
$$\pi(o_{k,\varepsilon})=\tfrac{4^{-k}}2,\qquad\pi(s_{k,\varepsilon})=\tfrac{w_k}{2a_k^2},\qquad\pi(0)=\tfrac23-\sum_k\tfrac{w_k}{a_k^2}.$$
The transitions are $P(o_{k,\varepsilon},o_{k,-\varepsilon})=P(o_{k,\varepsilon},0)=\frac12$, $P(s_{k,\varepsilon},s_{k,\varepsilon})=r_k$, and $P(s_{k,\varepsilon},0)=1-r_k$. From $0$, set $P(0,x)=\pi(x)P(x,0)/\pi(0)$ for $x\ne0$ and $P(0,0)=1-\sum_{x\ne0}P(0,x)$.

2. *Probability measure.* We have $\sum_k4^{-k}=\frac13$, so $\pi(0)+\sum_k4^{-k}+\sum_kw_k/a_k^2=\frac23+\frac13=1$. Since $w/(1+w)^2\le\frac14$, we have $w_k/a_k^2\le4^{-k}/4$, hence $\sum_kw_k/a_k^2\le\frac1{12}$ and $\pi(0)\ge\frac7{12}>\frac12$.

3. *Well-definedness, reversibility, and chain properties.* We have $\sum_{x\ne0}\pi(x)P(x,0)\le1-\pi(0)<\pi(0)$, so $P(0,0)>0$. Detailed balance between $0$ and the other states holds by construction. Between $o_{k,\varepsilon}$ and $o_{k,-\varepsilon}$, the masses and transition probabilities are equal in both directions. There are no other transitions apart from self-loops. Thus the chain is $\pi$-reversible, $\pi$ is stationary, and the chain is irreducible (every state can reach $0$, and $0$ can reach every state), positive recurrent, and aperiodic since $P(0,0)>0$.

4. *The function $h$.* Set $h(0)=0$, $h(o_{k,\varepsilon})=\varepsilon2^k$, and $h(s_{k,\varepsilon})=\varepsilon a_k$. Symmetry in $\varepsilon$ gives $\pi(h)=0$. Moreover,
$$\pi(|h|)=\sum_k2^{-k}+\sum_k\frac{w_k}{a_k}\le2,\qquad\pi(h^2)=\sum_k(1+w_k)=\infty .$$
Thus $h\in L^1\setminus L^2$.

5. *Formula (21).* We have $h(x)^2r(x)^n>0$ only on the sticky states: $r(o)=0$ and $h(0)=0$. Therefore
$$E_\pi[h^2r^n]=\sum_{k,\varepsilon}\frac{w_k}{2a_k^2}a_k^2r_k^n=\sum_kw_kr_k^n.$$

6. *$A=\infty$.* For $n\ge2$, consider the paths $(o_{k,\varepsilon},0,\dots,0)$, which have probability $\pi(o_{k,\varepsilon})\cdot\frac12\cdot P(0,0)^{n-2}$. Along these paths, $S_n=h(o_{k,\varepsilon})$. Hence
$$E[S_n^2]\ge\tfrac12P(0,0)^{n-2}\sum_{k,\varepsilon}\pi(o_{k,\varepsilon})h(o_{k,\varepsilon})^2=\tfrac12P(0,0)^{n-2}\sum_k1=\infty .$$
Thus $A_n=\infty$ for all $n\ge2$, and so $A=\infty$.

7. *$B$ is undefined.* Set $Y=h(X_0)h(X_1)$. Both states must be non-hub states. The nonzero transitions are the flips $o_{k,\varepsilon}\to o_{k,-\varepsilon}$, with $Y=-4^k$, and the self-loops $s\to s$, with $Y=a_k^2$. Thus
$$E[Y^-]=\sum_{k,\varepsilon}\frac{4^{-k}}2\cdot\frac12\cdot4^k=\sum_k\frac12=\infty,\qquad E[Y^+]=\sum_k w_kr_k .$$
If $\sum_kw_kr_k<\infty$, then $\gamma_1=-\infty$ and $\gamma_0=\infty$, so $B_m$ contains the indeterminate form $\infty-\infty$ and $B$ is undefined. If $\sum_kw_kr_k=\infty$, then $\gamma_1$ itself is undefined.

8. *Roberts condition for $w_k=2^{-k}$, $r_k=1-4^{-k}$.* Here $\sum_kw_kr_k<\infty$. Set $K_n=\lceil\log_4(2n)\rceil$. For $k\ge K_n$, $n4^{-k}\le\frac12$, and Bernoulli's inequality gives $(1-4^{-k})^n\ge1-n4^{-k}\ge\frac12$. Hence
$$E_\pi[h^2r^n]=\sum_k2^{-k}(1-4^{-k})^n\ge\tfrac12\sum_{k\ge K_n}2^{-k}=2^{-K_n}>\frac1{2\sqrt{2n}},$$
since $K_n<\log_4(2n)+1$. Thus $nE_\pi[h^2r^n]\ge\sqrt n/(2\sqrt2)\to\infty$. Moreover, $E_\pi[h^2r^n]\le\sum_kw_k<\infty$ for every $n$. $\square$

**Subtle points.** The two state families play separate roles. The oscillating states provide the infinite second moment and the negative first-order product. The sticky states satisfy the Roberts condition while having a finite second moment. The parameters are chosen so that the two families do not interfere. The general case (arbitrary weights) is distinct from the explicit special case, where the Roberts condition is actually verified.

**Why this is a beautiful proof.** This is a modular counterexample: each phenomenon (infinite variance, $\infty-\infty$ in $B$, and divergence in the Roberts condition) is isolated in a state family. Everything is verified by explicit calculations. The star structure around a hub makes reversibility automatic, and elementary estimates control $A$, $B$, and the Roberts condition simultaneously.

**Note on the selection.** I did not include the proofs of Theorem 2.1 and Theorem 4.1 (the equivalence between the CLT and the Poisson equation, and the realization of a Fourier function as autocovariances). They rely on heavier admitted results (Neveu) or on calculations too lengthy to reconstruct fully here.

### Proof 5 — The magic of the hardest point for independent Metropolis

**Available from:** 2026-11-30

**Source.** Brown and Jones [3], Proposition 1. We consider the case where the density ratio is finite and attains its maximum.

- [3] Austin Brown and Galin L. Jones, *Exact Convergence Analysis for Metropolis-Hastings Independence Samplers in Wasserstein Distances*, Section 2, Theorem 1 and Proposition 1.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Let $\pi$ be a target density and $q$ a proposal density, both strictly positive on a space equipped with a reference measure. The independent Metropolis algorithm proposes $Y\sim q$ and accepts the move from $x$ to $Y$ with probability
$$
\alpha(x,y)=\min\left(1,\frac{\pi(y)q(x)}{\pi(x)q(y)}\right).
$$
Suppose that $w=\pi/q$ attains its finite maximum $M$ at $x_\star$. For every $n\ge0$,
$$
P^n(x_\star,\cdot)=\bigl(1-(1-M^{-1})^n\bigr)\pi+(1-M^{-1})^n\delta_{x_\star}.
$$
In other words, starting from $x_\star$, the distribution at time $n$ is exactly a mixture of the target and the initial point mass.

**Proof.**

**Step one: calculate the kernel at $x_\star$.** Since $w(y)\le M=w(x_\star)$, the acceptance probability is $\alpha(x_\star,y)=w(y)/M$. Thus the accepted part of the kernel is
$$
q(y)\alpha(x_\star,y)\,dy=\frac{q(y)w(y)}{M}\,dy=\frac1M\pi(y)\,dy.
$$
Its total mass is $1/M$, so the rejection probability is $1-1/M$. Therefore,
$$
P(x_\star,\cdot)=M^{-1}\pi+(1-M^{-1})\delta_{x_\star}.
$$
Since $\int q\,w=1$, we have $M\ge1$: the coefficients are indeed those of a mixture of probability measures.
**Step two: use the invariance of $\pi$.** For all $x,y$,
$$
\pi(x)q(y)\alpha(x,y)
=\min\{\pi(x)q(y),\pi(y)q(x)\},
$$
a symmetric expression in $x,y$. Thus the kernel satisfies detailed balance with respect to $\pi$, including on the diagonal corresponding to rejection; in particular, $\pi P=\pi$.
**Step three: iterate without recalculating the transitions.** Write $a=1-1/M$. If $P^n(x_\star,\cdot)=(1-a^n)\pi+a^n\delta_{x_\star}$, then applying $P$ gives
$$
P^{n+1}(x_\star,\cdot)=(1-a^n)\pi+a^n[(1-a)\pi+a\delta_{x_\star}]
=(1-a^{n+1})\pi+a^{n+1}\delta_{x_\star}.
$$
The formula holds for $n=0$, and therefore for every $n$ by induction. Its value is that the chain's behavior is described exactly by a single constant $a$: until it leaves the extreme point, it stays there; after an accepted transition from that point, its distribution is already $\pi$.

#### Consequence for Wasserstein distance
Let $\rho$ be a measurable distance such that $D=\int\rho(x_\star,y)\pi(dy)<\infty$. If $a=1-M^{-1}$, then
$$
W_\rho(P^n(x_\star,\cdot),\pi)=a^nD.
$$
For the upper bound, construct a coupling as follows: with probability $1-a^n$, take two equal copies with distribution $\pi$; with probability $a^n$, take $x_\star$ and a random variable with distribution $\pi$. Its expected cost is $a^nD$. For the lower bound, the function $y\mapsto\rho(x_\star,y)$ is 1-Lipschitz. For any coupling $(U,V)$ of the two distributions, $\mathbb E[\rho(U,V)]\ge|\mathbb E[\rho(x_\star,U)]-\mathbb E[\rho(x_\star,V)]|=a^nD$. The bounds coincide. There was no need to assume the existence of an optimal coupling.

**Why this is a beautiful proof.** At the point where the target-to-proposal ratio is largest, an accepted proposal already has exactly the target distribution. This turns the entire evolution into an explicit mixture and makes even the Wasserstein distance exactly computable.

### Proof 6 — Perturbing a measure without losing its spectral gap

**Available from:** 2026-11-30

**Source.** Kim and Rao [5], Theorem 1. We give the complete comparison of right spectral gaps under a bounded perturbation.

- [5] Minhyeok Kim and Vinayak Rao, *Spectral Gap Inheritance for Metropolis–Hastings with Reversible Proposals*, Theorem 1.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Let $q$ be a probability measure and $K$ a kernel reversible with respect to $q$. Let $h$ be a bounded measurable function and set $d\pi=Z^{-1}e^h\,dq$, where $Z=q(e^h)$. The kernel $P$ proposes according to $K$ and accepts with probability $\alpha(x,y)=1\wedge e^{h(y)-h(x)}$. Then
$$
e^{-\operatorname{osc}(h)}\operatorname{Gap}_{R}(K)
\le \operatorname{Gap}_{R}(P)
\le e^{\operatorname{osc}(h)}\operatorname{Gap}_{R}(K),
$$
where $\operatorname{osc}(h)=\sup h-\inf h$, and the right spectral gap is the infimum of $\mathcal E_Q(f,f)/\operatorname{Var}_\nu(f)$ over nonconstant functions. For a kernel $Q$ invariant with respect to $\nu$,
$$
\mathcal E_Q(f,f)=\frac12\int\nu(dx)Q(x,dy)(f(y)-f(x))^2.
$$

**Proof.**

Set $m=\inf h$ and $M=\sup h$. Note that $e^m/Z\le d\pi/dq\le e^M/Z$, so the spaces $L^2(q)$ and $L^2(\pi)$ are identical as sets.
The accepted-flow measure is
$$
\pi(dx)K(x,dy)\alpha(x,y)
=\frac1Z\,q(dx)K(x,dy)\min(e^{h(x)},e^{h(y)}).
$$
Indeed, $e^{h(x)}(1\wedge e^{h(y)-h(x)})=\min(e^{h(x)},e^{h(y)})$. Reversibility of $K$ makes this measure symmetric. The rejected part remains on the diagonal and therefore does not contribute to the Dirichlet form. Consequently,
$$
\frac{e^m}{Z}\mathcal E_K(f,f)
\le\mathcal E_P(f,f)
\le\frac{e^M}{Z}\mathcal E_K(f,f).
$$
To compare variances, use the formula $\operatorname{Var}_\nu(f)=\inf_{c\in\mathbb R}\int(f-c)^2\,d\nu$. The density comparison gives a comparison of the two integrals for each constant $c$; taking their infimum yields
$$
\frac{e^m}{Z}\operatorname{Var}_q(f)
\le\operatorname{Var}_\pi(f)
\le\frac{e^M}{Z}\operatorname{Var}_q(f).
$$
The lower bound on $\mathcal E_P$ and upper bound on $\operatorname{Var}_\pi$ imply
$$
\frac{\mathcal E_P(f,f)}{\operatorname{Var}_\pi(f)}
\ge e^{m-M}\frac{\mathcal E_K(f,f)}{\operatorname{Var}_q(f)}.
$$
For the upper bound, use the other two inequalities. Taking the infimum over the same nonconstant functions gives both sides of the statement.

#### Takeaway
The normalization constant $Z$, unknown a priori, cancels in the ratio of energy to variance. The proof relies on two simultaneous changes of measure: flows are compared using the minimum of the two weights, and variances using their variational formula. Note that this is the **right** spectral gap, not automatically the absolute spectral gap, which also controls spectral values near $-1$.

**Why this is a beautiful proof.** Comparing both the accepted flows and the variances makes the unknown normalizing constant disappear. The result translates a simple bound on the perturbation into a quantitative comparison of spectral gaps.

### Proof 7 — From a weak Poincaré inequality to a polynomial rate

**Available from:** 2026-11-30

**Source.** Gao, Roberts, and Wang [9], Section 2. This proof explicitly treats a polynomial case of the weak inequality; it illustrates the mechanism of their Theorem 2.1 without reproducing its full generality.

- [9] Mengxi Gao, Gareth O. Roberts, and Andi Q. Wang, *Weak Poincaré Inequalities for Two-Component Deterministic-Scan Metropolis-within-Gibbs Samplers*, Section 2 and Theorems 2.1 and 2.2.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Let $T$ be a Markov kernel invariant with respect to $\pi$, and let $T^*$ be its adjoint in $L^2(\pi)$. Suppose there exist $C,\alpha>0$ such that, for every bounded, real-valued, centered function $g$ and every $s>0$,
$$
\|g\|_2^2\le s\bigl(\|g\|_2^2-\|Tg\|_2^2\bigr)
+Cs^{-\alpha}\operatorname{osc}(g)^2.
$$
Then, for every bounded, centered $f$, $\|T^nf\|_2^2=O(n^{-\alpha})$. The result holds without assuming that $T$ is reversible: the energy term is that of $T^*T$.

**Proof.**

Set $B=\operatorname{osc}(f)$. If $B=0$, the centered function is zero and there is nothing to prove. Otherwise, let $v_n=\|T^nf\|_2^2$. The kernel preserves constants and means, so $\pi(T^nf)=0$; it is also an averaging operator, so $\operatorname{osc}(T^nf)\le B$. Applying the assumption to $g=T^nf$ gives
$$
v_n\le s(v_n-v_{n+1})+Cs^{-\alpha}B^2.
$$
The term $v_n-v_{n+1}$ is nonnegative by the Markov contraction property in $L^2(\pi)$. It measures exactly the one-step loss of energy. If $v_n=0$, all subsequent values are zero. Otherwise, choose
$$
s_n=\left(\frac{2CB^2}{v_n}\right)^{1/\alpha},
$$
so that $Cs_n^{-\alpha}B^2=v_n/2$. The preceding inequality becomes
$$
v_n-v_{n+1}\ge A v_n^{1+1/\alpha},
\qquad A=\frac1{2(2CB^2)^{1/\alpha}}.
$$
If $v_{n+1}=0$, the conclusion follows. Otherwise, with $q=1/\alpha$, the convexity of $x\mapsto x^{-q}$ gives
$$
v_{n+1}^{-q}-v_n^{-q}
\ge qv_n^{-q-1}(v_n-v_{n+1})\ge qA.
$$
Summing from $0$ to $n-1$ and then inverting yields
$$
v_n\le\bigl(v_0^{-1/\alpha}+An/\alpha\bigr)^{-\alpha}.
$$
This is the claimed rate. The idea is to choose the free parameter $s$ at each step as a function of the current energy: the loss $v_n-v_{n+1}$ then becomes a power of $v_n$.
 Comparison with the classical Poincaré inequality
If we have directly $v_n\le C_0(v_n-v_{n+1})$, the same calculation gives $v_{n+1}\le(1-C_0^{-1})v_n$ and a geometric rate. By contrast, the weak inequality allows an oscillation remainder, so optimizing yields a subgeometric rate. The Markov property, through $\operatorname{osc}(T^nf)\le B$, prevents this remainder from growing over time.

**Why this is a beautiful proof.** Choosing the free parameter in terms of the current energy turns an abstract weak inequality into a concrete recurrence. Solving that recurrence reveals how a polynomial convergence rate emerges without reversibility.

### Proof 8 — Strong convergence without uniform operator convergence

**Available from:** 2026-11-30

**Source.** Mak and Hobert [8], Proposition 3.1. We isolate the analytical part of the proof: convergence in total variation almost everywhere is assumed here; the article derives it from its ergodicity assumptions.

- [8] Xavier Mak and James P. Hobert, *On the Existence of a Spectral Gap for Ergodic Markov Chains*, Proposition 3.1.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Let $P$ be a Markov kernel with invariant probability measure $\pi$. Suppose that, for $\pi$-almost every $x$, $P^n(x,\cdot)$ converges to $\pi$ in total variation. Then, for every $f\in L^2(\pi)$,
$$
\|P^nf-\pi(f)\|_{L^2(\pi)}\longrightarrow0.
$$
This is strong convergence: the function $f$ is fixed. It does not assert that $\|P^n-\Pi\|_{2\to2}$ converges to zero.

**Proof.**

First suppose $f$ is bounded. Convergence in total variation implies $P^nf(x)\to\pi(f)$ for $\pi$-almost every $x$. Moreover, $|P^nf(x)-\pi(f)|\le2\|f\|_\infty$. Since $\pi$ is a probability measure, dominated convergence gives
$$
\int|P^nf-\pi(f)|^2\,d\pi\longrightarrow0.
$$
Now take an arbitrary $f\in L^2(\pi)$. Its truncations $f_M=(-M)\vee(f\wedge M)$ are bounded and converge to $f$ in $L^2(\pi)$. By Jensen's inequality and the invariance of $\pi$,
$$
\|P^ng\|_2^2\le\int P^n(g^2)\,d\pi=\|g\|_2^2.
$$
In particular, with $\Pi g=\pi(g)$, we have
$$
\|P^nf-\Pi f\|_2
\le\|P^n(f-f_M)\|_2+\|P^nf_M-\Pi f_M\|_2+\|\Pi(f_M-f)\|_2
\le2\|f-f_M\|_2+\|P^nf_M-\Pi f_M\|_2.
$$
First choose $M$ to make the first term arbitrarily small, then let $n$ tend to infinity for the second. This proves the statement.

#### Why does the strong/uniform distinction matter?
Consider the Hilbert space $\ell^2(\mathbb N)$ and the operator $Ae_k=(1-1/k)e_k$. For each fixed vector $x$, the series $\sum_k(1-1/k)^{2n}|x_k|^2$ tends to zero by dominated convergence, so $A^nx\to0$. Yet $\|A^n\|=1$ for every $n$, since the factors $(1-1/k)^n$ approach $1$ as $k\to\infty$. This is an abstract operator, not necessarily a Markov kernel: it simply shows that strong convergence alone does not establish a spectral gap.

**Why this is a beautiful proof.** The argument first proves convergence for bounded functions, then extends it to all of $L^2$ using truncation and the Markov contraction. The diagonal-operator example makes the distinction between convergence for each function and uniform convergence especially vivid.

### Proof 9 — Averaging over symmetries: contraction can only help

**Available from:** 2026-11-30

**Source.** Choi and Wang [11], Theorem 3.2 and Corollary 3.2. We give a direct proof for a finite group; the article treats a more general setting and several averaging procedures.

- [11] Michael C. H. Choi and Youjia Wang, *Group-Averaged Markov Chains: Mixing Improvement*, Theorems 3.1 and 3.2 and Corollary 3.2.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Let $P$ be a Markov kernel invariant with respect to $\pi$, and let $G$ be a finite group acting on the state space and preserving $\pi$. For $g\in G$, write $U_gf(x)=f(gx)$ and
$$
Qf=\frac1{|G|}\sum_{g\in G}U_gf,\qquad P_G=QPQ.
$$
Then $Q$ is the orthogonal projection onto the functions invariant under $G$, and $P_G$ is a Markov kernel invariant with respect to $\pi$. On $L^2_0(\pi)$,
$$
\|P_G\|_{2\to2}\le\|P\|_{2\to2}.
$$
Thus the multiplicative spectral gap $1-\|P_G\|_{L^2_0\to L^2_0}$ is at least that of $P$.

**Proof.**

Each transformation $U_g$ is unitary: invariance of $\pi$ gives $\|U_gf\|_2=\|f\|_2$. Since $U_g^*=U_{g^{-1}}$ and inversion permutes the elements of $G$, we have $Q^*=Q$. Moreover, the product of two uniformly chosen elements of $G$ is uniform, so
$$
Q^2=\frac1{|G|^2}\sum_{g,h}U_gU_h=\frac1{|G|}\sum_{k\in G}U_k=Q.
$$
An idempotent self-adjoint operator is an orthogonal projection. The image of $Q$ is exactly the set of invariant functions: for every $h\in G$, $U_hQ=Q$, and if $f$ is invariant, $Qf=f$. In particular, $\|Q\|\le1$.
Each $U_g$ preserves positivity, constants, and $\pi$; $Q$ has the same properties, as does its composition with $P$. Thus $QPQ$ is indeed an invariant Markov operator. It preserves $L^2_0(\pi)$, on which
$$
\|QPQf\|_2\le\|P Qf\|_2\le\|P\|_{L^2_0\to L^2_0}\|Qf\|_2
\le\|P\|_{L^2_0\to L^2_0}\|f\|_2.
$$
Take the supremum over centered $f$ of norm $1$. Reversibility of $P$ is not needed for this comparison of norms.

#### Two nested groups
If $G_1\subset G_2$, every function invariant under $G_2$ is invariant under $G_1$. The orthogonal projections then satisfy $Q_2Q_1=Q_1Q_2=Q_2$. Hence,
$$
Q_2PQ_2=Q_2(Q_1PQ_1)Q_2
\quad\Longrightarrow\quad
\|Q_2PQ_2\|_{L^2_0\to L^2_0}\le\|Q_1PQ_1\|_{L^2_0\to L^2_0}.
$$
Thus, averaging over a larger group can improve, but never worsen, this measure. This says nothing about the computational cost of averaging or whether the improvement is strict in every problem.

#### Two-state example
On $\{0,1\}$ with uniform $\pi$, take $P(0,0)=P(1,1)=p$ and $P(0,1)=P(1,0)=1-p$. The centered space is spanned by $f=(1,-1)$ and $Pf=(2p-1)f$. If $G$ contains the identity and the swap of the two states, then $Qf=0$: on the centered space, $QPQ=0$. The multiplicative gap increases from $1-|2p-1|$ to $1$.

**Why this is a beautiful proof.** Averaging over a group becomes an orthogonal projection. Once this is recognized, the improvement follows from the elementary fact that placing a contraction on either side of an operator cannot increase its norm.

### Proof 10 — Poisson telescoping constructs a martingale

**Available from:** 2026-11-30

**Source.** Cuny and Lin [10], Proposition 2.2, and Brown, Rosenthal, and Zhou [4], Section 2.1. The proof below establishes the decomposition and its variance; the martingale CLT is then used as an external theorem.

- [4] Austin Brown, Jeffrey S. Rosenthal, and Quan Zhou, *Markov Chain CLTs: Resolving Open Problems*, Section 2.1, Theorems 2.1, 2.5, and 2.6.
- [10] Christophe Cuny and Michael Lin, *Global Central Limit Theorems for Markov Chains with Normal Transition Operator*, Propositions 2.1 and 2.2.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Let the chain be stationary with distribution $\pi$ and kernel $P$, and let $u\in L^2(\pi)$. For $h=(I-P)u$ and $S_n=\sum_{k=0}^{n-1}h(X_k)$, define
$$
D_{k+1}=u(X_{k+1})-Pu(X_k),\qquad M_n=\sum_{k=0}^{n-1}D_{k+1}.
$$
Then $(M_n)$ is a square-integrable martingale and
$$
S_n=M_n+u(X_0)-u(X_n),\qquad
\mathbb E_\pi[D_1^2]=\|u\|_2^2-\|Pu\|_2^2.
$$
If the chain is also ergodic, the martingale CLT for stationary ergodic martingale differences gives $S_n/\sqrt n\Rightarrow\mathcal N(0,\mathbb E[D_1^2])$.

**Admitted result: martingale CLT.** If $(D_k)$ is a stationary and ergodic sequence of square-integrable martingale differences with respect to its natural filtration, then
$$
\frac1{\sqrt n}\sum_{k=1}^n D_k\Rightarrow\mathcal N(0,\mathbb E[D_1^2]).
$$

**Proof.**

With $\mathcal F_k=\sigma(X_0,\ldots,X_k)$, the Markov property gives $\mathbb E[u(X_{k+1})\mid\mathcal F_k]=Pu(X_k)$. Thus $\mathbb E[D_{k+1}\mid\mathcal F_k]=0$. Stationarity and Jensen's inequality ensure that $D_{k+1}\in L^2$.
For each $k$, directly verify that
$$
h(X_k)=u(X_k)-Pu(X_k)
=D_{k+1}+u(X_k)-u(X_{k+1}).
$$
The sum of the final terms telescopes, giving the stated decomposition. Next, by the conditional variance identity,
$$
\mathbb E[D_1^2]
=\mathbb E[u(X_1)^2]-\mathbb E[(Pu(X_0))^2]
=\|u\|_2^2-\|Pu\|_2^2.
$$
The second term in the decomposition is negligible on the $\sqrt n$ scale: stationarity and Markov's inequality give, for $\varepsilon>0$,
$$
\mathbb P\!\left(\frac{|u(X_0)-u(X_n)|}{\sqrt n}>\varepsilon\right)
\le\frac{\mathbb E[|u(X_0)-u(X_n)|^2]}{n\varepsilon^2}
\le\frac{4\|u\|_2^2}{n\varepsilon^2}.
$$
Finally, the martingale differences are stationary and ergodic whenever the chain is. The martingale CLT cited in the statement applies to $M_n/\sqrt n$; Slutsky's lemma allows us to add the negligible remainder.

#### The subtle point
In Theorem 2.1 of [4], the solution $u$ may not belong to $L^2(\pi)$, or even to $L^1(\pi)$. If it is finite almost surely, stationarity gives $u(X_n)/\sqrt n\to0$ in probability; but one must then separately justify that the increment $D_{k+1}$ belongs to $L^2$. This is precisely one of the difficulties resolved by [4]. The proof above does not claim to establish that general theorem.

**Why this is a beautiful proof.** The Poisson equation splits a dependent sum into a martingale and a telescoping boundary term. The boundary becomes negligible at the central-limit scale, revealing the variance through a conditional variance identity.

### Proof 11 — Why a Metropolis kernel is reversible

**Available from:** 2026-11-30

**Source.** Milinanni and Nyquist [2], Section 2.3; Brown and Jones [3], Section 2. This elementary identity underlies both articles. We consider strictly positive densities.

- [2] Federica Milinanni and Pierre Nyquist, *A Large Deviation Principle for the Empirical Measures of Metropolis–Hastings Chains*, Section 2.3, Theorem 4.1 and Lemma 5.2.
- [3] Austin Brown and Galin L. Jones, *Exact Convergence Analysis for Metropolis-Hastings Independence Samplers in Wasserstein Distances*, Section 2, Theorem 1 and Proposition 1.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Let $\pi(x)$ be a target density and $q(x,y)$ a proposal density, both strictly positive. The algorithm accepts $y$ from $x$ with probability
$$
\alpha(x,y)=1\wedge\frac{\pi(y)q(y,x)}{\pi(x)q(x,y)}.
$$
Show that the corresponding Metropolis–Hastings kernel is reversible with respect to $\pi$.

**Proof.**

The density of the accepted flow from $x$ to $y$ under the candidate stationary distribution is
$$
\pi(x)q(x,y)\alpha(x,y)
=\min\{\pi(x)q(x,y),\pi(y)q(y,x)\}.
$$
The right-hand side is unchanged when $x$ and $y$ are exchanged, so the accepted flows are symmetric. Rejections form a measure supported on the diagonal $(x,x)$, which is also symmetric. Thus the full flow $\pi(dx)P(x,dy)$ is symmetric, which is exactly reversibility. Integrating over the first coordinate gives $\pi P=\pi$.
The beauty of this identity is that although the acceptance ratio may look complicated, multiplying it by the proposed flow reduces it to a minimum. The algorithm retains only the part common to the proposed flows in both directions.

**Why this is a beautiful proof.** Multiplying the acceptance probability by the proposed flow turns a complicated ratio into the minimum of the two opposite flows. Symmetry, and hence reversibility, is then visible at a glance.

### Proof 12 — A Metropolis kernel with a fixed proposal is Feller

**Available from:** 2026-11-30

**Source.** Milinanni and Nyquist [2], Lemma 5.2. We give a special case with easy-to-check assumptions, not their full set of assumptions.

- [2] Federica Milinanni and Pierre Nyquist, *A Large Deviation Principle for the Empirical Measures of Metropolis–Hastings Chains*, Section 2.3, Theorem 4.1 and Lemma 5.2.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** On $\mathbb R^d$, suppose $\pi$ and $q$ are continuous, strictly positive densities, with independent proposal $q$. Then the independent Metropolis kernel $P$ maps every bounded continuous function $f$ to a bounded continuous function $Pf$.

**Proof.**

Set $w=\pi/q$. By positivity and continuity, $w$ is continuous and strictly positive; for each $y$, the map $x\mapsto\alpha(x,y)=1\wedge w(y)/w(x)$ is continuous. The kernel satisfies
$$
Pf(x)=\int f(y)\alpha(x,y)q(y)\,dy
+f(x)\left[1-\int\alpha(x,y)q(y)\,dy\right].
$$
Take a sequence $x_j\to x$. For each $y$, $\alpha(x_j,y)\to\alpha(x,y)$ and $|\alpha(x_j,y)|\le1$. The integrands are dominated by $\|f\|_\infty q(y)$ and $q(y)$, respectively, both of which are integrable. The dominated convergence theorem therefore gives convergence of both integrals. Since $f(x_j)\to f(x)$, we obtain $Pf(x_j)\to Pf(x)$. Finally, $|Pf|\le\|f\|_\infty$ since $P$ is a probability kernel.
The proof separates the two mechanisms of the algorithm: accepted moves and rejections that stay in place. In particular, it avoids assuming without verification that the rejection probability is continuous: here this continuity follows from the second application of dominated convergence.

**Why this is a beautiful proof.** Splitting the transition into acceptance and rejection exposes exactly what must be continuous. The same dominated convergence argument controls both pieces, including the otherwise easily overlooked rejection probability.

### Proof 13 — Stopping times: a submartingale exit bound

**Available from:** 2026-11-30

**Source.** Brešar, Mijatović, and Roberts [7], Lemma 2.9. Here is a simplified version without overshoot, highlighting the proof mechanism; the article treats jumps with overshoot and more general assumptions.

- [7] Miha Brešar, Aleksandar Mijatović, and Gareth Roberts, *Ergodic Central Limit Theorem for Subgeometric Markov Chains*, Lemma 2.9.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Let $(Z_n)$ be a chain on $[a,b]$ and let $\tau=\inf\{n\ge0:Z_n\in\{a,b\}\}$. Suppose $\tau<\infty$ almost surely and $(Z_{n\wedge\tau})$ is a submartingale. Then, starting from $Z_0=z\in[a,b]$,
$$
\mathbb P_z(Z_\tau=b)\ge\frac{z-a}{b-a}.
$$

**Proof.**

For every $n$, the submartingale property gives $\mathbb E_z[Z_{n\wedge\tau}]\ge z$. Since $Z_{n\wedge\tau}\in[a,b]$ and $\tau<\infty$ almost surely, dominated convergence allows us to pass to the limit: $\mathbb E_z[Z_\tau]\ge z$. If $p=\mathbb P_z(Z_\tau=b)$, then $Z_\tau$ takes only the values $a$ and $b$, so $\mathbb E_z[Z_\tau]=bp+a(1-p)$. Rearranging gives $p\ge(z-a)/(b-a)$.
This reasoning shows why a positive gap between the initial value and the lower level forces a certain chance of exiting through the upper boundary. In [7], the argument must also control the value when the process overshoots the upper threshold; an overshoot bound is essential and must not be ignored when jumps are possible.

**Why this is a beautiful proof.** A submartingale inequality for the stopped process becomes a bound on an exit probability because the terminal value has only two possible values. The proof turns a pathwise question into a single expectation.

### Proof 14 — The Cesàro formula for variances

**Available from:** 2026-11-30

**Source.** Brown, Rosenthal, and Zhou [4], Section 3.1. An algebraic identity explains why a covariance series gives an asymptotic variance.

- [4] Austin Brown, Jeffrey S. Rosenthal, and Quan Zhou, *Markov Chain CLTs: Resolving Open Problems*, Section 2.1, Theorems 2.1, 2.5, and 2.6.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Let $(X_n)$ be a stationary chain with distribution $\pi$. Suppose $h\in L^2(\pi)$ and $\pi(h)=0$. Set $\gamma_k=\mathbb E_\pi[h(X_0)h(X_k)]$, $B_m=\gamma_0+2\sum_{k=1}^m\gamma_k$, and $S_n=\sum_{i=0}^{n-1}h(X_i)$. Show that
$$
\frac1n\operatorname{Var}(S_n)
=\gamma_0+2\sum_{k=1}^{n-1}\left(1-\frac{k}{n}\right)\gamma_k
=\frac1n\sum_{m=0}^{n-1}B_m.
$$
Also show that if $B_m\to B\in\mathbb R$, then $\operatorname{Var}(S_n)/n\to B$.

**Proof.**

To verify the first equality, expand the square. There are $n$ diagonal covariance terms, each equal to $\gamma_0$. For each lag $k\ge1$, there are exactly $n-k$ pairs $(i,i+k)$, each appearing twice in the square. For the second equality, the covariance $\gamma_k$ appears in $B_k,B_{k+1},\ldots,B_{n-1}$, that is, $n-k$ times.
If $B_m\to B\in\mathbb R$, the Cesàro theorem therefore gives $\operatorname{Var}(S_n)/n\to B$. To see this directly, split the average into its first $M$ terms and the remainder. For fixed $M$, the contribution of the first $M$ differences $(B_m-B)$ divided by $n$ tends to zero; for sufficiently large $M$, all remaining differences are uniformly small. It is important not to reverse the reasoning: convergence of the Cesàro means does not in general guarantee convergence of the sequence $(B_m)$ itself.

**Why this is a beautiful proof.** Counting pairs with the same lag reveals that normalized variances are Cesàro averages of partial covariance sums. A probabilistic limit is thus explained by a simple triangular pattern in the covariance expansion.

### Proof 15 — Uniformizing estimates using the Baire category theorem

**Available from:** 2026-11-30

**Source.** Cuny and Lin [10], Proposition 2.1, implication (iii) to (iv). We show the mechanism of this implication for the space $L^2_0(\pi)$.

- [10] Christophe Cuny and Michael Lin, *Global Central Limit Theorems for Markov Chains with Normal Transition Operator*, Propositions 2.1 and 2.2.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Let $(X_n)$ be stationary with distribution $\pi$. For $f\in L^2_0(\pi)$, write $Z_n(f)=n^{-1/2}\sum_{k=0}^{n-1}f(X_k)$. If, for each fixed $f$, the sequence $(Z_n(f))_n$ is tight, then there exists a decreasing function $c:(0,\infty)\to[0,1]$ tending to zero at infinity such that
$$
\sup_{n\ge1}\mathbb P\bigl(|Z_n(f)|>a\|f\|_2\bigr)\le c(a)
\quad\text{for every }f\in L^2_0(\pi)\text{ and all }a>0.
$$
The conclusion is much more uniform than the assumption: the same function simultaneously controls every $f$.

**Proof.**

Fix $\varepsilon>0$. For $m\in\mathbb N$, consider
$$
F_m=\left\{f\in L^2_0(\pi):\sup_{n\ge1}\mathbb P(|Z_n(f)|>m)\le\varepsilon\right\}.
$$
These sets cover $L^2_0(\pi)$ by the assumed tightness for each $f$. They are closed. Indeed, if $f_j\to f$ in $L^2(\pi)$, then for fixed $n$, stationarity and the triangle inequality give
$$
\|Z_n(f_j)-Z_n(f)\|_{L^2(\mathbb P_\pi)}
\le\sqrt n\,\|f_j-f\|_2\longrightarrow0.
$$
Thus $Z_n(f_j)\to Z_n(f)$ in probability. Lower semicontinuity of the probability of an open set gives $\mathbb P(|Z_n(f)|>m)\le\liminf_j\mathbb P(|Z_n(f_j)|>m)$. This inequality holds for each $n$, proving closedness.
The space $L^2_0(\pi)$ is complete. By the Baire category theorem, one of the closed sets $F_m$ contains an open ball $B(f_0,r)$. For any $g$ with $\|g\|_2<r$, both $f_0+g$ and $f_0$ belong to $F_m$. By linearity,
$$
\mathbb P(|Z_n(g)|>2m)
\le\mathbb P(|Z_n(f_0+g)|>m)+\mathbb P(|Z_n(f_0)|>m)
\le2\varepsilon
$$
uniformly in $n$. For $f\ne0$, applying this inequality to $g=rf/(2\|f\|_2)$ gives
$$
\sup_n\mathbb P\!\left(|Z_n(f)|>\frac{4m}{r}\|f\|_2\right)\le2\varepsilon.
$$
Finally, define $c(a)$ as the supremum of these probabilities over $n$ and all functions $f\ne0$. This function is decreasing and, since $\varepsilon$ is arbitrary, tends to zero. The case $f=0$ is immediate. The proof is a probabilistic analogue of the uniform boundedness principle: Baire turns a pointwise property into an estimate valid on a ball, and linearity extends it to the whole space.

**Why this is a beautiful proof.** Baire's theorem turns tightness for each individual function into a uniform estimate on a ball. Linearity and rescaling then extend that local estimate to the entire space, in the spirit of uniform boundedness.

### Proof 16 — Comparing the energies of $T$ and $T^*T$

**Available from:** 2026-11-30

**Source.** Gao, Roberts, and Wang [9], Lemmas 2.1 and 2.2. We work with real-valued functions and an invariant kernel.

- [9] Mengxi Gao, Gareth O. Roberts, and Andi Q. Wang, *Weak Poincaré Inequalities for Two-Component Deterministic-Scan Metropolis-within-Gibbs Samplers*, Section 2 and Theorems 2.1 and 2.2.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Let $T$ be a Markov kernel invariant with respect to $\pi$, and let $\mathcal E(T,f)=\|f\|_2^2-\langle f,Tf\rangle_\pi$. Show that, for every real-valued function $f\in L^2(\pi)$,
$$
\mathcal E(T^*T,f)\le 2\mathcal E(T,f).
$$
If, in addition, $T$ is reversible and positive, show that
$$
\mathcal E(T^2,f)\ge \mathcal E(T,f).
$$
*Hint*: for the last question, use the spectral measure. 

**Proof.**

#### First inequality: without reversibility
For every $f\in L^2(\pi)$,
$$
\mathcal E(T^*T,f)=\|f\|_2^2-\|Tf\|_2^2
\le2\bigl(\|f\|_2^2-\langle f,Tf\rangle_\pi\bigr)=2\mathcal E(T,f).
$$
Indeed, expanding the squared norm of the residual gives
$$
2\mathcal E(T,f)-\mathcal E(T^*T,f)
=\|f\|_2^2-2\langle f,Tf\rangle_\pi+\|Tf\|_2^2
=\|f-Tf\|_2^2\ge0.
$$
The fact that $T$ is a contraction follows from Jensen's inequality and the invariance of $\pi$. Thus the energy of $T^*T$ is itself nonnegative. The identity above is more precise than the inequality: it states exactly what is lost in the comparison.

#### Second inequality: when $T$ is reversible and positive
Suppose $T=T^*$ and $\langle f,Tf\rangle_\pi\ge0$ for every $f$. Since $T$ is a contraction, the spectrum of $T$ lies in $[0,1]$. The spectral theorem gives a positive measure $\mu_f$ on $[0,1]$ such that
$$
\mathcal E(T^2,f)=\int_0^1(1-\lambda^2)\,\mu_f(d\lambda)
\ge\int_0^1(1-\lambda)\,\mu_f(d\lambda)
=\mathcal E(T,f).
$$
The scalar inequality used is simply $1-\lambda^2\ge1-\lambda$ for $\lambda\in[0,1]$. Without positivity, it can fail: for an eigenmode with eigenvalue $-1$, the energy of $T$ is $2$ times the squared norm, while that of $T^2$ is zero. This explains the precise role of the positivity assumption.

**Why this is a beautiful proof.** The first comparison is not merely an inequality: its exact remainder is the square $\|f-Tf\|_2^2$. The second reduces an operator statement to a scalar inequality on the spectrum and shows why positivity matters.

### Proof 17 — A uniform convergence bound via minorization

**Available from:** 2026-11-30

**Source.** Brown and Jones [3], Theorem 1, for the upper bound; the formulation below focuses on the independent Metropolis kernel.

- [3] Austin Brown and Galin L. Jones, *Exact Convergence Analysis for Metropolis-Hastings Independence Samplers in Wasserstein Distances*, Section 2, Theorem 1 and Proposition 1.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Let $\pi$ be a target density and $q$ a strictly positive proposal density. The independent Metropolis kernel $P$ proposes according to $q$ and accepts $y$ from $x$ with probability $\alpha(x,y)=1\wedge w(y)/w(x)$, where $w=\pi/q$.

Suppose $w=\pi/q\le M<\infty$ everywhere and set $\varepsilon=1/M$. Then, for all initial distributions $\mu,\nu$,
$$
\|\mu P^n-\nu P^n\|_{\mathrm{TV}}\le(1-\varepsilon)^n\|\mu-\nu\|_{\mathrm{TV}},
$$
where $\|\mu-\nu\|_{\mathrm{TV}}=\sup_A|\mu(A)-\nu(A)|$. In particular, with $\nu=\pi$, convergence is geometric uniformly in $\mu$.

**Proof.**

For every $x,y$, since $w(x)\le M$ and $w(y)\le M$,
$$
\alpha(x,y)=1\wedge\frac{w(y)}{w(x)}\ge\frac{w(y)}{M}.
$$
Thus the accepted flow dominates $q(y)w(y)\,dy/M=\varepsilon\pi(dy)$, so $P(x,\cdot)\ge\varepsilon\pi(\cdot)$. If $\varepsilon=1$, this minorization forces $P(x,\cdot)=\pi$ and the conclusion is immediate. Otherwise, define
$$
R(x,\cdot)=\frac{P(x,\cdot)-\varepsilon\pi(\cdot)}{1-\varepsilon}.
$$
This is a Markov kernel and $P=\varepsilon\Pi+(1-\varepsilon)R$. Since $\mu\Pi=\nu\Pi=\pi$, we obtain $\mu P-\nu P=(1-\varepsilon)(\mu R-\nu R)$. Every Markov kernel contracts total variation: for every set $A$, $0\le R(x,A)\le1$, so $|\int R(x,A)(\mu-\nu)(dx)|\le\|\mu-\nu\|_{\mathrm{TV}}$. Iterating gives the bound.
This proof can be viewed as regeneration: at each step, a common component of weight $\varepsilon$ erases dependence on the current state. The decomposition is an analytical tool; it does not assume that the algorithm knows or actually computes $M$.

**Why this is a beautiful proof.** A lower bound on every transition reveals a common component shared by all starting states. That component erases the difference between initial distributions, leaving a geometric contraction at each step.

### Proof 18 — Tightness yields equicontinuous characteristic functions

**Available from:** 2026-11-30

**Source.** Brown, Rosenthal, and Zhou [4], Lemma A.2. We show the uniform property used in the paper; it does not assume the existence of any moments.

- [4] Austin Brown, Jeffrey S. Rosenthal, and Quan Zhou, *Markov Chain CLTs: Resolving Open Problems*, Section 2.1, Theorems 2.1, 2.5, and 2.6.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** If a family of real-valued random variables $(Z_i)_{i\in I}$ is tight, their characteristic functions $\varphi_i(t)=\mathbb E[e^{itZ_i}]$ are uniformly equicontinuous on $\mathbb R$: for every $\varepsilon>0$, the same $\delta>0$ works for all indices and all points $s,t$.

**Proof.**

To establish the bound, split according to the event $\{|Z_i|\le R\}$ and its complement. Since $|e^{ia}-e^{ib}|\le\min(2,|a-b|)$,
$$
|\varphi_i(t)-\varphi_i(s)|
\le R|t-s|+2\mathbb P(|Z_i|>R).
$$
For $\varepsilon>0$, tightness lets us choose $R\ge1$ such that $\sup_i\mathbb P(|Z_i|>R)<\varepsilon/4$. Then $\delta=\varepsilon/(2R)$ makes the first term strictly less than $\varepsilon/2$ whenever $|t-s|<\delta$. The second term is also less than $\varepsilon/2$. These choices are independent of $i,s,t$.
In [4], only equicontinuity at $0$ is needed: $\varphi_i(0)=1$, so it provides a small $t\ne0$ for which all $\varphi_i(t)$ remain close to $1$. This property allows division by their means without risking a zero denominator.

**Why this is a beautiful proof.** Splitting into a bounded region and a small tail converts tightness directly into equicontinuity. No moment assumption is needed: the characteristic functions are controlled using only boundedness and the probability of the tail.

### Proof 19 — Constructing a Poisson solution from tightness alone

**Available from:** 2026-11-30

**Source.** Brown, Rosenthal, and Zhou [4], Theorem 2.1, implication (i) to (iii). This proof uses Lemma 2.2 of [4] as a prerequisite; it follows from a theorem of Neveu. This deep lemma is stated precisely below, but its proof is not reproduced. The rest of the implication is proved here.

- [4] Austin Brown, Jeffrey S. Rosenthal, and Quan Zhou, *Markov Chain CLTs: Resolving Open Problems*, Section 2.1, Theorems 2.1, 2.5, and 2.6.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** The state space is Polish, and “ergodic” means $\phi$-irreducible and aperiodic. Let $(X_n)$ be a stationary ergodic Markov chain with kernel $P$ and distribution $\pi$. Let $h\in L^1(\pi)$ and $S_n=\sum_{k=0}^{n-1}h(X_k)$. Suppose $(S_n/\sqrt n)$ is tight. Then $\pi(h)=0$, and there exists a finite measurable function $u$ such that $P|u|<\infty$ and $(I-P)u=h$, $\pi$-almost everywhere, while $d(x,y)=u(y)-Pu(x)$ belongs to $L^2(\Gamma)$, where $\Gamma(dx,dy)=\pi(dx)P(x,dy)$.

**Admitted result: Lemma 2.2 of [4].** There exist a measurable function $a$ satisfying $0<a\le1$, a probability measure $\rho(dx)=a(x)\pi(dx)/\pi(a)$, and a linear operator $\mathcal U$ defined on the centered functions in $L^1(\pi)$. For every such function $f$, $\mathcal Uf$ is finite $\pi$-almost everywhere, $P|\mathcal Uf|<\infty$, $(I-P)\mathcal Uf=f$, and $\rho(\mathcal Uf)=0$. Moreover, $\mathcal U$ is continuous from $L^1(\pi)$ to $L^1(a\pi)$ and, for every function $v\in L^1(\pi)$,
$$
\mathcal U[(I-P)v]=v-\rho(v).
$$

**Proof.**

#### Preliminary lemma: tightness and equicontinuity

If a family of real-valued random variables $(Z_i)_{i\in I}$ is tight, their characteristic functions $\varphi_i(t)=\mathbb E[e^{itZ_i}]$ are uniformly equicontinuous on $\mathbb R$: for every $\varepsilon>0$, the same $\delta>0$ works for all indices and all points $s,t$.
To establish the bound, split according to the event $\{|Z_i|\le R\}$ and its complement. Since $|e^{ia}-e^{ib}|\le\min(2,|a-b|)$,
$$
|\varphi_i(t)-\varphi_i(s)|
\le R|t-s|+2\mathbb P(|Z_i|>R).
$$
For $\varepsilon>0$, tightness lets us choose $R\ge1$ such that $\sup_i\mathbb P(|Z_i|>R)<\varepsilon/4$. Then $\delta=\varepsilon/(2R)$ makes the first term strictly less than $\varepsilon/2$ whenever $|t-s|<\delta$. The second term is also less than $\varepsilon/2$. These choices are independent of $i,s,t$.
In [4], only equicontinuity at $0$ is needed: $\varphi_i(0)=1$, so it provides a small $t\ne0$ for which all $\varphi_i(t)$ remain close to $1$. This property allows division by their means without risking a zero denominator.

#### The external tool: the normalized Poisson inverse
These properties remain true for a complex-valued function by applying them to its real and imaginary parts. Since $a>0$ almost everywhere, $a\pi$ and $\pi$ are equivalent measures. Convergence in $L^1(a\pi)$ therefore implies convergence in $\pi$-probability: on $\{a\ge\eta\}$ this follows from Markov's inequality, while $\pi(a<\eta)\to0$ as $\eta\downarrow0$.

#### Step 1: stop the sum at a geometric time
For $p\in(0,1)$, take $N_p$ independent of the chain with $\mathbb P(N_p=n)=p(1-p)^{n-1}$. Set $Y_n=S_n/\sqrt n$. Since $\mathbb E[pN_p]=1$, Markov's inequality gives $\mathbb P(pN_p>K)\le1/K$ for every $K>0$. By independence, $Y_{N_p}$ is a mixture of the distributions of $Y_n$, and the family $(Y_{N_p})_{0<p<1}$ is tight. The product of two tight families of random variables is tight, since
$$
\mathbb P(|AB|>R)\le\mathbb P(|A|>K)+\mathbb P(|B|>R/K).
$$
It follows that $\sqrt p\,S_{N_p}=\sqrt{pN_p}\,Y_{N_p}$ is tight uniformly in $p$. The preliminary lemma provides a fixed real $t\ne0$ such that
$$
\left|\mathbb E_\pi[e^{it\sqrt p S_{N_p}}]-1\right|\le\frac12
\qquad\text{for all }p\in(0,1).
$$

#### Step 2: a conditional characteristic function
Write $\theta=t\sqrt p$, $g_p(x)=\mathbb E_x[e^{i\theta S_{N_p}}]$, and $c_p=\pi(g_p)$. We have $|g_p|\le1$ and $|c_p|\ge1/2$. Condition on the first step and on the event $\{N_p=1\}$. On its complement, the remaining duration is geometric with parameter $p$ and independent of the future. Thus,
$$
g_p=e^{i\theta h}[p+(1-p)Pg_p].
$$
Multiplying by $e^{-i\theta h}$ and rearranging gives
$$
(I-P)g_p=(1-e^{-i\theta h})g_p+p(1-Pg_p).
$$
The function $g_p$ is complex-valued and bounded; take its real part after normalization:
$$
u_p=\operatorname{Re}\!\left(\frac{g_p}{i\theta c_p}\right),\qquad h_p=(I-P)u_p,\qquad d_p(x,y)=u_p(y)-Pu_p(x).
$$
For every $p$, $u_p$ and $h_p$ are bounded and $\pi(h_p)=0$. However, one should not assume that the bounds on $u_p$ are uniform in $p$: the factor $1/\theta$ may diverge.

#### Step 3: the residual converges to $h$
First, the preceding equation and $|1-e^{-iz}|\le|z|$ give
$$
\|(I-P)g_p\|_{L^1(\pi)}
\le|\theta|\pi(|h|)+2p\longrightarrow0.
$$
Invariance of $\pi$ ensures that $(I-P)g_p$ is centered. Neveu's lemma therefore gives
$$
g_p-\rho(g_p)=\mathcal U[(I-P)g_p]\longrightarrow0
\quad\text{in }\pi\text{-probability}.
$$
The difference is bounded in absolute value by $2$, so convergence also holds in $L^1(\pi)$. Since $c_p=\pi(g_p)$, we have $|c_p-\rho(g_p)|\le\pi(|g_p-\rho(g_p)|)\to0$. The lower bound on $|c_p|$ implies
$$
\left\|\frac{g_p}{c_p}-1\right\|_{L^1(\pi)}
\le2\pi(|g_p-\rho(g_p)|)+2|c_p-\rho(g_p)|\longrightarrow0.
$$
This means that $g_p$ becomes close to a constant that may depend on $p$; we do not claim that this constant has a limit.
Dividing the identity from Step 2 by $i\theta c_p$ and taking the real part gives
$$
h_p=\operatorname{Re}\left[
\frac{1-e^{-i\theta h}}{i\theta}\frac{g_p}{c_p}
+\frac{p(1-Pg_p)}{i\theta c_p}
\right].
$$
The first factor converges pointwise to $h$, the second converges to $1$ in probability, and the final term is bounded in absolute value by $4\sqrt p/|t|$. Thus $h_p\to h$ in $\pi$-probability. Moreover, $|h_p|\le2|h|+4/|t|$, an integrable bound independent of $p$. Hence the $h_p$ are uniformly integrable, and convergence in probability implies $h_p\to h$ in $L^1(\pi)$. Since each $h_p$ is centered, $\pi(h)=0$.

#### Step 4: quadratic control of the increments
Conditional variance and stationarity give
$$
\int|g_p(y)-Pg_p(x)|^2\,\Gamma(dx,dy)
=\|g_p\|_2^2-\|Pg_p\|_2^2.
$$
The equation for $g_p$ and Jensen's inequality, applied to the mixture of $1$ and $Pg_p$, give $|g_p|^2\le p+(1-p)|Pg_p|^2$. After integration, the preceding difference of norms is therefore at most $p$. Since taking the real part cannot increase the absolute value,
$$
\|d_p\|_{L^2(\Gamma)}^2
\le\frac{p}{\theta^2|c_p|^2}
\le\frac4{t^2}.
$$
The factor $p$ in the variance exactly offsets the factor $\theta^2=t^2p$ in the denominator: this is where the $\sqrt p$ scaling plays its role.

#### Step 5: pass to the limit without assuming $u\in L^1(\pi)$
Set $u=\mathcal Uh$ and $v_p=\mathcal Uh_p$. The lemma gives $v_p\to u$ in $\pi$-probability and $v_p=u_p-\rho(u_p)$. Since $(I-P)u_p=h_p$, the constants cancel in the identity
$$
d_p(x,y)=v_p(y)-v_p(x)+h_p(x).
$$
Both marginals of $\Gamma$ are $\pi$: the first by definition and the second by invariance. Consequently, $d_p$ converges in $\Gamma$-probability to $u(y)-u(x)+h(x)=u(y)-Pu(x)$. Choose a sequence $p_j\downarrow0$ and then a subsequence along which convergence holds $\Gamma$-almost surely. Fatou's lemma and the preceding bound show that
$$
\int|u(y)-Pu(x)|^2\,\Gamma(dx,dy)
\le\liminf_j\|d_{p_j}\|_2^2\le4/t^2.
$$
The other properties of $u$ follow from the Poisson inverse. This completes the proof: tightness of the sums has produced a square-integrable martingale increment without assuming $h\in L^2(\pi)$.

**Why this is a beautiful proof.** A random geometric stopping time and characteristic functions turn tightness of normalized sums into approximations to a Poisson solution. The square-root scaling gives a uniform quadratic bound, which survives the limit through Fatou's lemma; the construction relies on the admitted Poisson inverse.

### Proof 20 — From bounded differences to concentration: the independent case

**Available from:** 2026-11-30

**Source.** Dedecker and Gouëzel [1], Theorem 2, in the special case of a chain whose successive states are independent. The general proof in [1] treats geometrically ergodic chains and requires return and coupling arguments not used below.

- [1] Jérôme Dedecker and Sébastien Gouëzel, *Subgaussian Concentration Inequalities for Geometrically Ergodic Markov Chains*, Theorem 2.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Let $X_1,\ldots,X_n$ be independent, and let $F$ be a function such that changing only the $i$-th coordinate changes $F$ by at most $c_i$. Then, for every $r>0$,
$$
\mathbb P\bigl(|F(X_1,\ldots,X_n)-\mathbb EF|\ge r\bigr)
\le2\exp\left(-\frac{2r^2}{\sum_{i=1}^n c_i^2}\right),
$$
with the obvious interpretation if all the constants are zero.

**Proof.**

#### An exponential lemma
If a centered random variable $Y$ lies almost surely in an interval $[a,b]$ of length $c$, then $\mathbb E[e^{\lambda Y}]\le e^{\lambda^2c^2/8}$. To see this, set $\Lambda(\lambda)=\log\mathbb E[e^{\lambda Y}]$. Under the exponentially tilted distribution with density proportional to $e^{\lambda Y}$, $\Lambda''(\lambda)$ is the variance of $Y$. For any random variable $V\in[a,b]$, $\operatorname{Var}(V)\le(b-a)^2/4$: indeed, $\operatorname{Var}(V)\le\mathbb E[(V-(a+b)/2)^2]$. Hence $\Lambda''\le c^2/4$, and since $\Lambda(0)=\Lambda'(0)=0$, integrating twice gives the bound.

#### Martingale proof
Let $\mathcal F_i=\sigma(X_1,\ldots,X_i)$ and $M_i=\mathbb E[F\mid\mathcal F_i]$. Then $F-\mathbb EF=\sum_{i=1}^nD_i$, where $D_i=M_i-M_{i-1}$ and $\mathbb E[D_i\mid\mathcal F_{i-1}]=0$.
Fix the first $i-1$ coordinates and consider the function of $x_i$ obtained by integrating out the future coordinates. Independence ensures that their distribution does not depend on $x_i$; the bounded-differences property therefore ensures that this function has oscillation at most $c_i$. Conditional on $\mathcal F_{i-1}$, $D_i$ is centered and lies in an interval of length at most $c_i$. Applying the preceding lemma conditionally gives
$$
\mathbb E[e^{\lambda D_i}\mid\mathcal F_{i-1}]
\le e^{\lambda^2c_i^2/8}.
$$
Iterating conditional expectations yields
$$
\mathbb E[e^{\lambda(F-\mathbb EF)}]
\le\exp\left(\frac{\lambda^2}{8}\sum_{i=1}^nc_i^2\right).
$$
For $\lambda>0$, Markov's inequality applied to the exponential gives an upper-tail bound. Choosing $\lambda=4r/\sum_i c_i^2$ yields $\mathbb P(F-\mathbb EF\ge r)\le e^{-2r^2/\sum_i c_i^2}$. The same proof applied to $-F$ controls the other tail.
The idea generalized in [1] is to retain the martingale decomposition while controlling the influence of a coordinate on a dependent future. In the independent case, this influence is bounded exactly by $c_i$; for a chain, it can propagate and requires further analysis.

**Why this is a beautiful proof.** Revealing the coordinates one at a time turns the function into a sum of martingale differences. Bounded differences control each increment, and their exponential bounds combine into a Gaussian tail.

### Proof 21 — Why an excessively large importance weight slows convergence

**Available from:** 2026-11-30

**Source.** Austin Brown [6], Section 3. The elementary bound below follows directly from the construction of independent Metropolis; it is not the full cutoff-profile theorem of [6].

- [6] Austin Brown, *Convergence of Independence Metropolis-Hastings Algorithms in High Dimensions: Iteration Lengths, Cutoff Profiles, and Diagnostic Unreliability*, Section 3.

**Statement.** Let $Q$ be the proposal distribution and $\Pi$ the target, with $\Pi\ll Q$ and $w=d\Pi/dQ$. An independent Metropolis chain starts with distribution $Q$. For any $L>0$, set $A_L=\{w\ge L\}$. For every integer $T\ge0$,
$$
\|\mathcal L(X_T)-\Pi\|_{\mathrm{TV}}
\ge \Pi(A_L)-\frac{T+1}{L}.
$$
The bound may be negative; it is informative when the target places mass on a region $A_L$ that proposals visit too rarely.

**Proof.**

Write $Y_0$ for the initial state and $Y_1,\ldots,Y_T$ for the successive proposals. All these variables have marginal distribution $Q$. By construction, $X_T$ belongs to the set of values $Y_0,\ldots,Y_T$, whether or not any rejections occurred. By the union bound,
$$
\mathbb P(X_T\in A_L)\le
\sum_{j=0}^T\mathbb P(Y_j\in A_L)=(T+1)Q(A_L).
$$
Now $\Pi(A_L)=\int_{A_L}w\,dQ\ge LQ(A_L)$, so $Q(A_L)\le1/L$. Evaluating the difference between the two distributions on $A_L$ gives the bound.
Now suppose that, for a sequence of problems, $H_n\to\infty$ and $\log w_n/H_n\to1$ in $\Pi_n$-probability. For $\eta\in(0,1/2)$, take $L_n=e^{(1-\eta)H_n}$ and $T_n=\lfloor e^{(1-2\eta)H_n}\rfloor$. Then $\Pi_n(A_{L_n})\to1$ and $(T_n+1)/L_n\to0$. Thus the total variation distance at time $T_n$ tends to $1$.
The mechanism is transparent: the target concentrates on points with exponentially large importance weights, while these points are exponentially rare under the proposal. With too few proposals, there is almost no chance of seeing one. This lower bound proves neither the upper bound nor the cutoff profile studied in [6].

**Why this is a beautiful proof.** A region important to the target is rare under the proposal precisely because its importance weights are large. A union bound on the proposed points then gives a lower bound on the mixing time without analyzing the acceptance decisions.

### Proof 22 — A dependent chain that remains concentrated

**Available from:** 2026-11-30

**Source.** Dedecker and Gouëzel [1], Theorem 2. We prove a special case under a uniform contraction assumption, stronger than the general geometric ergodicity considered in the article.

- [1] Jérôme Dedecker and Sébastien Gouëzel, *Subgaussian Concentration Inequalities for Geometrically Ergodic Markov Chains*, Theorem 2.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Let $(X_i)_{1\le i\le n}$ be a chain on a finite space with kernel $P$. Suppose that, for some $\delta<1$,
$$
\sup_{x,y}\|P(x,\cdot)-P(y,\cdot)\|_{\mathrm{TV}}\le\delta.
$$
If $F$ has bounded differences $c_1,\ldots,c_n$, then, for $r>0$,
$$
\mathbb P(|F-\mathbb EF|\ge r)\le
2\exp\left(-\frac{2r^2}{\sum_{i=1}^n b_i^2}\right),
\qquad b_i=\sum_{j=i}^n c_j\delta^{j-i}.
$$
In particular, Young's convolution inequality gives $\sum_i b_i^2\le(1-\delta)^{-2}\sum_i c_i^2$. Independence corresponds to $\delta=0$.

**Proof.**

#### Exponential lemma

If a centered random variable $Y$ lies almost surely in an interval $[a,b]$ of length $c$, then $\mathbb E[e^{\lambda Y}]\le e^{\lambda^2c^2/8}$. To see this, set $\Lambda(\lambda)=\log\mathbb E[e^{\lambda Y}]$. Under the exponentially tilted distribution with density proportional to $e^{\lambda Y}$, $\Lambda''(\lambda)$ is the variance of $Y$. For any random variable $V\in[a,b]$, $\operatorname{Var}(V)\le(b-a)^2/4$: indeed, $\operatorname{Var}(V)\le\mathbb E[(V-(a+b)/2)^2]$. Thus $\Lambda''\le c^2/4$, and since $\Lambda(0)=\Lambda'(0)=0$, integrating twice gives the bound.

#### Proof: couple two futures
On a finite space, two distributions $\mu,\nu$ admit a maximal coupling $(U,V)$ such that $\mathbb P(U\ne V)=\|\mu-\nu\|_{\mathrm{TV}}$. Construct it by making the variables equal on their common mass $\min(\mu,\nu)$, then distributing the residual masses. For two chains started at states $x,y$, use a maximal coupling of their transitions at each step; once they meet, make them evolve together. If they are distinct, the probability they remain distinct at the next step is at most $\delta$. By induction,
$$
\mathbb P(X_j\ne X_j')\le\delta^{j-i},\qquad j\ge i,
$$
when the two chains are initialized at states $x,y$ at time $i$. At the initial time, the bound is $1$.

#### Control a martingale difference
Set $M_i=\mathbb E[F\mid X_1,\ldots,X_i]$ and $D_i=M_i-M_{i-1}$. Fix the history through time $i-1$ and compare two possible values $x,y$ at time $i$. Couple their futures using the construction above. Changing the coordinates one at a time gives
$$
|F(x_1,\ldots,x_{i-1},X_i,\ldots,X_n)
-F(x_1,\ldots,x_{i-1},X_i',\ldots,X_n')|
\le\sum_{j=i}^nc_j\mathbf1_{\{X_j\ne X_j'\}}.
$$
Taking expectations, the difference between the two conditional expectations is at most $b_i$. Thus, conditional on the past, $D_i$ is centered and lies in an interval of length at most $b_i$. The exponential lemma above gives $\mathbb E[e^{\lambda D_i}\mid\mathcal F_{i-1}]\le e^{\lambda^2b_i^2/8}$. Iterate this estimate and optimize over $\lambda$, exactly as in the independent case.
This proof explains both the similarity to and the difference from McDiarmid's inequality: a change at time $i$ can affect all future times, but coupling makes its influence decay geometrically. Theorem [1] goes beyond this uniform contraction.

**Why this is a beautiful proof.** Coupling measures how a change at one time propagates into the future, while the martingale decomposition converts those influences into concentration. Geometric contraction makes the effect of dependence explicit through the coefficients $b_i$.

### Proof 23 — A two-state chain for which the constant $4$ is optimal

**Available from:** 2026-11-30

**Source.** Brown, Rosenthal, and Zhou [4], Proposition 2.7. We calculate the asymptotic variance using the Poisson equation rather than a spectral series.

- [4] Austin Brown, Jeffrey S. Rosenthal, and Quan Zhou, *Markov Chain CLTs: Resolving Open Problems*, Section 2.1, Theorems 2.1, 2.5, and 2.6.
- [10] Christophe Cuny and Michael Lin, *Global Central Limit Theorems for Markov Chains with Normal Transition Operator*, Propositions 2.1 and 2.2.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** On $\{-1,1\}$, let $P(x,x)=\delta$ and $P(x,-x)=1-\delta$, with $0<\delta<1$. The invariant distribution is uniform, and the chain $(X_n)$ is stationary. For $h(x)=x$ and $S_n=\sum_{k=0}^{n-1}h(X_k)$, the CLT variance is $\sigma^2=\delta/(1-\delta)$, while $\operatorname{Var}(S_2)=4\delta$. Consequently, $\operatorname{Var}(S_2)/\sigma^2=4(1-\delta)\to4$ as $\delta\downarrow0$.

**Admitted result: Poisson decomposition and martingale CLT**, presented, in particular, in [10].

Let the chain be stationary with distribution $\pi$ and kernel $P$, and let $u\in L^2(\pi)$. For $h=(I-P)u$ and $S_n=\sum_{k=0}^{n-1}h(X_k)$, define
$$
D_{k+1}=u(X_{k+1})-Pu(X_k),\qquad M_n=\sum_{k=0}^{n-1}D_{k+1}.
$$
Then $(M_n)$ is a square-integrable martingale and
$$
S_n=M_n+u(X_0)-u(X_n),\qquad
\mathbb E_\pi[D_1^2]=\|u\|_2^2-\|Pu\|_2^2.
$$
If the chain is also ergodic, the martingale CLT for stationary ergodic martingale differences gives $S_n/\sqrt n\Rightarrow\mathcal N(0,\mathbb E[D_1^2])$.

**Proof.**

The transition matrix is symmetric, so the uniform distribution is invariant and the chain is reversible. The state space is finite, and the chain is irreducible and aperiodic. Then
$$
Ph(x)=\delta x+(1-\delta)(-x)=(2\delta-1)h(x).
$$
Set $\lambda=2\delta-1$ and $u=h/(1-\lambda)$. We have $(I-P)u=h$. The result recalled above applies, and the CLT variance is
$$
\sigma^2=\|u\|_2^2-\|Pu\|_2^2
=\frac{1-\lambda^2}{(1-\lambda)^2}
=\frac{1+\lambda}{1-\lambda}
=\frac{\delta}{1-\delta}.
$$
Moreover, $S_2=X_0+X_1$ equals $2X_0$ if the chain stays in the same state and $0$ if it switches states. Since the first case has probability $\delta$, $\mathbb E[S_2^2]=4\delta$; the mean is zero, so this is indeed its variance.
When $\delta$ is small, the chain almost always alternates between the two states. Two consecutive observations almost always cancel, but the rare repetitions produce a nonzero variance. The calculation shows that the constant $4$ in the bound of Brown, Rosenthal, and Zhou cannot be replaced by a smaller universal constant.

**Why this is a beautiful proof.** A two-state chain makes a sharp constant visible through an elementary calculation. Near-perfect alternation causes successive observations to cancel, while rare repetitions determine both variances and make their ratio approach $4$.

### Proof 24 — Conjugating a kernel by symmetries does not decrease the right spectral gap

**Available from:** 2026-11-30

**Source.** Choi and Wang [11], Theorem 3.1. We prove the monotonicity result for a finite group; strict improvement and the article's sharper bounds require additional assumptions.

- [11] Michael C. H. Choi and Youjia Wang, *Group-Averaged Markov Chains: Mixing Improvement*, Theorems 3.1 and 3.2 and Corollary 3.2.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Let $P$ be a Markov kernel invariant with respect to $\pi$, and let $G$ be a finite group acting on the state space and preserving $\pi$. For $g\in G$, define $U_g f(x)=f(gx)$; these operators are unitary on $L^2(\pi)$.

Define the conjugation-averaged kernel by
$$
\overline P=\frac1{|G|}\sum_{g\in G}U_g P U_g^{-1}.
$$
For an invariant kernel $K$, define its right spectral gap by
$$
\operatorname{Gap}_R(K)=\inf_{f\in L^2_0(\pi),\,\|f\|_2=1}
\bigl(1-\langle f,Kf\rangle_\pi\bigr).
$$
Then $\operatorname{Gap}_R(\overline P)\ge\operatorname{Gap}_R(P)$.

**Proof.**

To verify this, fix $f\in L^2_0(\pi)$ with norm $1$. Each $U_g^{-1}f$ remains centered and has norm $1$, since the $U_g$ are unitary and preserve constants. By the definition of the infimum, for each such vector,
$$
1-\langle U_g^{-1}f,P U_g^{-1}f\rangle_\pi
\ge\operatorname{Gap}_R(P).
$$
By unitarity, the inner product equals $\langle f,U_gPU_g^{-1}f\rangle_\pi$. Averaging over $g$ gives $1-\langle f,\overline Pf\rangle_\pi\ge\operatorname{Gap}_R(P)$. Taking the infimum over $f$ completes the proof.
The argument is a form of the variational principle: every conjugate kernel has the same right spectral gap as $P$, and an average of energies cannot fall below their common lower bound. This conclusion does not guarantee strict improvement; for example, if $P$ commutes with every symmetry, then $\overline P=P$.

**Why this is a beautiful proof.** Each symmetry merely changes coordinates and preserves the variational lower bound. Averaging these bounds shows that symmetrization cannot decrease the right spectral gap, without requiring strict improvement.

### Proof 25 — Zero entropy cost characterizes stationarity

**Available from:** 2026-11-30

**Source.** Milinanni and Nyquist [2], Theorem 4.1 and the definition of the rate function. We establish a property of this formulation in the special setting of a finite irreducible state space.

- [2] Federica Milinanni and Pierre Nyquist, *A Large Deviation Principle for the Empirical Measures of Metropolis–Hastings Chains*, Section 2.3, Theorem 4.1 and Lemma 5.2.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Let $P$ be an irreducible transition matrix on a finite set $E$, with unique invariant probability measure $\pi$. For a probability measure $\nu$, define
$$
I(\nu)=\inf_{Q:\,\nu Q=\nu}
\sum_{x\in E}\nu(x)D\bigl(Q(x,\cdot)\,\|\,P(x,\cdot)\bigr),
$$
where $D$ is relative entropy, infinite if a transition of $Q$ is impossible under $P$. Then $I(\nu)\ge0$ and $I(\nu)=0$ if and only if $\nu=\pi$.

**Proof.**
For two distributions $q,p$ on a finite set, $D(q\|p)=\sum_{y:q(y)>0}q(y)\log(q(y)/p(y))$, with the convention $D=\infty$ if $q(y)>0=p(y)$. The inequality $\log t\le t-1$ implies $D(q\|p)\ge0$; equality holds exactly when $q=p$. It follows immediately that $I(\nu)\ge0$, and that $I(\pi)=0$ by choosing $Q=P$.
Conversely, suppose $I(\nu)=0$. The set of stochastic matrices $Q$ satisfying $\nu Q=\nu$ is closed in a finite product of simplices, hence compact; it is nonempty, for example by taking $Q(x,\cdot)=\nu$. The cost is lower semicontinuous, with the convention above. Thus it attains its infimum at some matrix $Q_\star$.
Since each term in the cost is nonnegative, zero cost forces $D(Q_\star(x,\cdot)\|P(x,\cdot))=0$ for every $x$ such that $\nu(x)>0$. For these $x$, the rows of $Q_\star$ and $P$ coincide. The other rows do not contribute to $\nu Q_\star$, so $\nu P=\nu Q_\star=\nu$. Uniqueness of the invariant probability measure for a finite irreducible matrix gives $\nu=\pi$.
The result expresses the interpretation of the rate function: to observe an atypical empirical distribution $\nu$, one pays the entropy cost of modifying the kernel to make it invariant. This cost is zero only when the original kernel already suffices. The proof alone does not establish the large deviations principle of [2].

**Why this is a beautiful proof.** Compactness makes the infimum attainable, and nonnegativity forces every relevant row of a zero-cost kernel to agree with the original one. An optimization statement thereby becomes the simple invariant-measure equation $\nu P=\nu$.

### Proof 26 — An ergodic chain without uniform convergence in $L^2$

**Available from:** 2026-11-30

**Source.** Mak and Hobert [8], Proposition 3.1 and discussion of strong convergence. The following example illustrates the distinction between the two types of convergence for a genuine Markov chain.

- [8] Xavier Mak and James P. Hobert, *On the Existence of a Spectral Gap for Ergodic Markov Chains*, Proposition 3.1.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Construct an ergodic Markov chain with invariant distribution $\pi$ such that $P^k f\to\pi(f)$ in $L^2(\pi)$ for every fixed function $f$, but $\|P^k-\Pi\|_{2\to2}=1$ for every $k$.

**Admitted results: convergence.** For an irreducible and aperiodic chain on a countable space with invariant probability measure $\pi$, the transition distributions converge to $\pi$ in total variation from every state. Moreover, if $P$ is a kernel invariant with respect to $\pi$ such that $P^k(x,\cdot)\to\pi$ in total variation for $\pi$-almost every $x$, then, for every $f\in L^2(\pi)$,
$$
\|P^k f-\pi(f)\|_{L^2(\pi)}\longrightarrow0.
$$
This last property is the analytical part of Proposition 3.1 of [8].

**Proof.**

#### Construction
Take $E=\{1,2,\ldots\}$, $a_n=2^{-n}$, and $\nu(n)=3\cdot4^{-n}$. Set
$$
P(n,m)=(1-a_n)\mathbf1_{\{n=m\}}+a_n\nu(m),
\qquad \pi(n)=2^{-n}.
$$
Both $\nu$ and $\pi$ are probability distributions. From state $n$, the chain stays put with probability close to $1$ for large $n$; with probability $a_n$, it draws a new state according to $\nu$.

#### Reversibility and ergodicity
For $n\ne m$,
$$
\pi(n)P(n,m)=2^{-n}2^{-n}\,3\cdot4^{-m}
=3\cdot4^{-n}4^{-m},
$$
which is symmetric in $n,m$. Detailed balance is also immediate on the diagonal. Thus $\pi$ is invariant and $P$ is reversible. Every transition has positive probability; the chain is irreducible and aperiodic. Since it has an invariant probability measure, it is positive recurrent and converges to $\pi$ from every state.
By Proposition 3.1 of [8], $P^kf\to\pi(f)$ in $L^2(\pi)$ for every fixed $f$.

#### Yet the operator norm does not decrease
For each $n$, set $f_n=\mathbf1_{\{n\}}-\pi(n)$. Then $\|f_n\|_2^2=\pi(n)(1-\pi(n))$. Using invariance and the covariance formula,
$$
\frac{\langle f_n,P^k f_n\rangle_\pi}{\|f_n\|_2^2}
=\frac{P^k(n,\{n\})-\pi(n)}{1-\pi(n)}.
$$
The chain can stay at $n$ for $k$ steps without ever drawing from $\nu$; this path has probability $(1-a_n)^k$. For fixed $k$, this probability tends to $1$ as $n\to\infty$, while $\pi(n)\to0$. Thus the quotient above tends to $1$.
By Cauchy–Schwarz, this quotient is bounded above by $\|(P^k-\Pi)f_n\|_2/\|f_n\|_2$, so $\|P^k-\Pi\|_{2\to2}\ge1$. The reverse inequality follows from the Markov contraction on the centered space: $\|P^k-\Pi\|\le1$. Therefore, for every $k$,
$$
\|P^k-\Pi\|_{2\to2}=1.
$$
Each fixed function eventually forgets its starting point, but for every time $k$ one can choose a state $n$ so sticky that a function concentrated around that state has barely changed. The order of quantifiers is what changes: “for every $f$, then $k$ large” does not mean “for large $k$, uniformly over $f$.”

**Why this is a beautiful proof.** An explicit chain separates two easily confused notions of convergence. Every fixed function eventually converges, yet increasingly sticky states provide a new slowly converging test function at every time.

### Proof 27 — The exponential formula for relative entropy

**Available from:** 2026-11-30

**Source.** Milinanni and Nyquist [2], the variational formulation of entropy in the study of large deviations. We prove the identity on a finite space.

- [2] Federica Milinanni and Pierre Nyquist, *A Large Deviation Principle for the Empirical Measures of Metropolis–Hastings Chains*, Section 2.3, Theorem 4.1 and Lemma 5.2.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Let $p$ be a strictly positive probability distribution on the finite set $E$ and let $F:E\to\mathbb R$. Then
$$
\log\left(\sum_{x\in E}p(x)e^{F(x)}\right)
=\sup_{q\in\mathcal P(E)}
\left\{\sum_xq(x)F(x)-D(q\|p)\right\}.
$$
The maximizer is the tilted distribution $q_F(x)=p(x)e^{F(x)}/Z$, where $Z=\sum_xp(x)e^{F(x)}$.

**Proof.**

Since $p$ is strictly positive, so is $q_F$. For any probability distribution $q$, expand its relative entropy with respect to $q_F$:
$$
\begin{aligned}
D(q\|q_F)
&=\sum_xq(x)\log\frac{q(x)}{p(x)e^{F(x)}/Z}\\
&=D(q\|p)-\sum_xq(x)F(x)+\log Z.
\end{aligned}
$$
Nonnegativity of relative entropy gives $\sum qF-D(q\|p)\le\log Z$. For $q=q_F$, the entropy $D(q_F\|q_F)$ is zero, so the bound is attained, proving the identity. The maximizer is unique because relative entropy is zero only when its two arguments coincide.
This formula replaces the logarithm of an exponential expectation with an optimization over alternative distributions, offset by an entropy cost. In large deviations, the choice of $q$ describes a way to make the event under study more likely; the cost $D(q\|p)$ measures the price of this change of distribution.

**Why this is a beautiful proof.** One change of measure rewrites the gap between the proposed variational expression and its bound as a relative entropy. Its nonnegativity proves the inequality and identifies the optimizer at the same time.

### Proof 28 — Two weak inequalities combine into one

**Available from:** 2026-11-30

**Source.** Gao, Roberts, and Wang [9], Theorem 2.2, first formula. We give a direct proof of the composed inequality; the article's sharper formula for convex conjugates is not proved here.

- [9] Mengxi Gao, Gareth O. Roberts, and Andi Q. Wang, *Weak Poincaré Inequalities for Two-Component Deterministic-Scan Metropolis-within-Gibbs Samplers*, Section 2 and Theorems 2.1 and 2.2.

**Conventions.** For a probability measure $\pi$ and a Markov kernel $P$, write $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$, and $\langle f,g\rangle_\pi=\int fg\,d\pi$ for real-valued functions. The notation $\Pi f=\pi(f)$ denotes the projection onto the constants, and $L^2_0(\pi)$ is the space of mean-zero functions. A kernel is reversible if $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Statement.** Suppose that, for every bounded centered function $f$ and all $s_1,s_2>0$,
$$
\|f\|_2^2\le s_1\mathcal E_1(f)+\beta_1(s_1)\operatorname{osc}(f)^2,
\qquad
\mathcal E_1(f)\le s_2\mathcal E_2(f)+\beta_2(s_2)\operatorname{osc}(f)^2.
$$
Then, for every $s>0$,
$$
\|f\|_2^2\le s\mathcal E_2(f)+\beta(s)\operatorname{osc}(f)^2,
\qquad
\beta(s)=\inf_{s_1s_2=s}\{\beta_1(s_1)+s_1\beta_2(s_2)\}.
$$

**Proof.**

Indeed, substituting the second inequality into the first immediately gives
$$
\|f\|_2^2\le s_1s_2\mathcal E_2(f)
+[\beta_1(s_1)+s_1\beta_2(s_2)]\operatorname{osc}(f)^2.
$$
Impose $s_1s_2=s$, then take the infimum over all possible decompositions of $s$. If the infimum is not attained, take a sequence of decompositions whose costs converge to it; the inequality passes to the limit because the energy term no longer depends on the decomposition.
This operation is useful when it is easy to study an auxiliary chain using energy $\mathcal E_1$ and compare that energy with $\mathcal E_2$ for the chain actually used. The two errors do not simply add: the second is multiplied by the parameter from the first step, hence the optimization.

**Why this is a beautiful proof.** Substitution combines two estimates into one, while optimizing over the split of the parameter keeps track of how the two errors interact. This simple mechanism lets an auxiliary energy transfer a weak inequality to another.

### Proof 29 — Semiconcavity from a minimum of quadratics

**Available from:** 2026-12-01

**Source.** Éloi Tanguy, Rémi Flamary, and Julie Delon, [*Properties of discrete Sliced Wasserstein losses*](https://arxiv.org/abs/2307.10352), Propositions 2.3 and 2.4.

**Notation.** Let $n,d,p\ge1$, let $Z=(z_1,\ldots,z_n)\in\mathbb R^{n\times d}$ be fixed, and let $\theta_1,\ldots,\theta_p$ be unit vectors. For $Y=(y_1,\ldots,y_n)$, let
$$
w_\theta(Y)=\min_{\pi\in\mathfrak S_n}\frac1n\sum_{k=1}^n
\bigl(\theta^T y_k-\theta^T z_{\pi(k)}\bigr)^2,\quad
E_p(Y)=\frac1p\sum_{i=1}^p w_{\theta_i}(Y),\quad
E(Y)=\int_{S^{d-1}}w_\theta(Y)\,d\sigma(\theta),
$$
where $\sigma$ is the uniform probability measure on the sphere. The minimum is the squared one-dimensional Wasserstein distance between the projected uniform empirical measures.

**Statement.** Prove that $E_p(Y)-\frac1n\|Y\|_F^2$ and $E(Y)-\frac1n\|Y\|_F^2$ are concave.

**Proof.**

For $m=(m_1,\ldots,m_p)\in\mathfrak S_n^p$, define
$$
q_m(Y)=\frac1{np}\sum_{i=1}^p\sum_{k=1}^n
\bigl(\theta_i^T y_k-\theta_i^T z_{m_i(k)}\bigr)^2.
$$
The minimizations over the permutations are independent, so $E_p=\min_m q_m$. Put $A=p^{-1}\sum_i\theta_i\theta_i^T$. Expanding the squares shows that
$$
q_m(Y)=\frac1n\sum_k y_k^T A y_k+\ell_m(Y)+c,
$$
where $\ell_m$ is linear and $c$ is independent of $m$ and $Y$. Thus
$$
E_p(Y)-\frac1n\|Y\|_F^2
=\frac1n\sum_k y_k^T(A-I)y_k+\min_m(\ell_m(Y)+c).
$$
The minimum of affine functions is concave. The quadratic term is also concave: for every $u$, $u^TAu=p^{-1}\sum_i(\theta_i^Tu)^2\le\|u\|^2$.

For $E$, apply the same argument with $p=1$: each function $w_\theta(Y)-\|Y\|_F^2/n$ is concave. Integrating its concavity inequality with respect to $\sigma$ proves the result for $E$.

**Why this is a beautiful proof.** A useful regularity property for nonsmooth optimization follows from a simple algebraic observation: the matching changes only the linear part of each quadratic. Integration then transfers semiconcavity to the continuous energy without differentiating it.

### Proof 30 — From pointwise to uniform convergence of sliced energies

**Available from:** 2026-12-01

**Source.** Tanguy, Flamary, and Delon, [*Properties of discrete Sliced Wasserstein losses*](https://arxiv.org/abs/2307.10352), Theorem 2.3.

**Notation.** Fix $Z=(z_1,\ldots,z_n)\in\mathbb R^{n\times d}$. For a unit vector $\theta$, let
$$
w_\theta(Y)=\min_{\pi\in\mathfrak S_n}\frac1n\sum_{k=1}^n
\bigl(\theta^T(y_k-z_{\pi(k)})\bigr)^2.
$$
Let $\theta_1,\theta_2,\ldots$ be independent and uniformly distributed on $S^{d-1}$, and define $E_p(Y)=p^{-1}\sum_{i=1}^p w_{\theta_i}(Y)$ and $E(Y)=\mathbb E[w_{\theta_1}(Y)]$.

**Statement.** For every compact $K\subset\mathbb R^{n\times d}$, prove that $\sup_{Y\in K}|E_p(Y)-E(Y)|\to0$ almost surely.

**Proof.**

Choose $R$ such that $\|y_k\|,\|y'_k\|\le R$ for every $Y,Y'\in K$, and put $M=\max_l\|z_l\|$. For each matching $\pi$, the difference of the corresponding squared costs satisfies
$$
\left|\frac1n\sum_k(\theta^T(y_k-z_{\pi(k)}))^2
-\frac1n\sum_k(\theta^T(y'_k-z_{\pi(k)}))^2\right|
\le\frac{2(R+M)}n\sum_k\|y_k-y'_k\|
\le\frac{2(R+M)}{\sqrt n}\|Y-Y'\|_F.
$$
The same bound holds for the minima over $\pi$. Consequently $w_\theta$, $E_p$, and $E$ have a common Lipschitz constant $L$ on $K$, independently of $\theta$ and $p$.

Choose a countable dense subset $D$ of $K$. For every $Y\in D$, the random variables $w_{\theta_i}(Y)$ are bounded and independent, so the strong law gives $E_p(Y)\to E(Y)$ almost surely. By countability, all these convergences hold simultaneously outside one null set.

Fix an outcome outside that null set and $\varepsilon>0$. Compactness gives a finite $\delta$-net of $K$ with centers in $D$, where $2L\delta<\varepsilon/2$ (any positive $\delta$ works if $L=0$). For large $p$, the error at every center is less than $\varepsilon/2$. For any $Y\in K$, comparing it with a nearby center bounds its error by $\varepsilon/2+2L\delta<\varepsilon$. Thus convergence is uniform.

**Why this is a beautiful proof.** A Lipschitz constant uniform in the direction upgrades pointwise convergence to uniform convergence without a concentration inequality. The countable dense subset lets us work outside a single null set, avoiding an uncountable union of exceptional sets.

### Proof 31 — Why local minima cannot lie on a matching boundary

**Available from:** 2026-12-01

**Source.** Tanguy, Flamary, and Delon, [*Properties of discrete Sliced Wasserstein losses*](https://arxiv.org/abs/2307.10352), Theorem 3.2. The following formulation explicitly assumes the nondegeneracy properties used in its proof.

**Notation.** For $m=(m_1,\ldots,m_p)\in\mathfrak S_n^p$, put
$$
q_m(Y)=\frac1{np}\sum_{i=1}^p\sum_{k=1}^n
\bigl(\theta_i^T y_k-\theta_i^T z_{m_i(k)}\bigr)^2,
\qquad E_p(Y)=\min_m q_m(Y).
$$
Here the $\theta_i$ are fixed unit vectors and $Z=(z_1,\ldots,z_n)$ is fixed. Identifying $Y$ with a vector $y\in\mathbb R^{nd}$, write $q_m(y)=\frac12y^TBy-a_m^Ty+b$, where $B$ and $b$ do not depend on $m$.

**Statement.** Assume that $B$ is positive definite and that $a_m\ne a_{m'}$ whenever $m\ne m'$. Prove that every local minimum of $E_p$ has a unique minimizing matching $m$. Show also that, on the open set where the minimizing matching is unique, local minima, zero-gradient points, and points minimizing their active quadratic coincide.

**Proof.**

Let $Y$ be a local minimum and let $m$ be an active matching: $E_p(Y)=q_m(Y)$. If $g=\nabla q_m(Y)\ne0$, then for small $t>0$,
$$
E_p\!\left(Y-t\frac g{\|g\|}\right)
\le q_m\!\left(Y-t\frac g{\|g\|}\right)
=E_p(Y)-t\|g\|+o(t)<E_p(Y),
$$
contradicting local minimality. Thus every active quadratic has gradient zero at $Y$.

If two matchings $m,m'$ were active, their gradients would both vanish, so $By=a_m=a_{m'}$. The assumed distinctness forces $m=m'$. There is therefore a unique active matching.

Because there are finitely many quadratics, a unique active matching remains active in a neighborhood of $Y$. On that neighborhood, $E_p=q_m$. Since $B$ is positive definite, $\nabla q_m(Y)=0$ holds exactly when $Y$ is the unique global minimizer of $q_m$; such a point is a local minimum of $E_p$. Conversely, any local minimum has zero gradient by the first part.

The distinctness assumption is essential to this argument and is not automatic for arbitrary samples or repeated points in $Z$.

**Why this is a beautiful proof.** A smooth quadratic touching the energy from above supplies a descent direction whenever its gradient is nonzero. Thus, at a local minimum, every active quadratic must be stationary. The distinctness assumption then rules out several active matchings, leaving no local minima hidden on matching boundaries.

### Proof 32 — A Lyapunov drift for noisy sliced-Wasserstein SGD

**Available from:** 2026-12-01

**Source.** Tanguy, Flamary, and Delon, [*Properties of discrete Sliced Wasserstein losses*](https://arxiv.org/abs/2307.10352), Proposition 4.2.

**Notation.** Fix $Z=(z_1,\ldots,z_n)\in\mathbb R^{n\times d}$, $a\ge0$, and $0<\alpha_0<1$. Given $Y$, draw $\theta$ uniformly on $S^{d-1}$ and independently draw $\varepsilon\sim\mathcal N(0,I_{nd})$. Choose a permutation $\pi_\theta$ that matches the projections of $Y$ and $Z$ in sorted order, with a fixed tie-breaking rule, and set
$$
\varphi(Y,\theta)_k=\frac2n\theta\theta^T(y_k-z_{\pi_\theta(k)}),
\qquad Y'=Y-\alpha\varphi(Y,\theta)+\alpha a\varepsilon.
$$
Let $P_\alpha V(Y)=\mathbb E[V(Y')\mid Y]$ and $V(Y)=\|Y\|_F^2$.

**Statement.** Prove that there are constants $R>0$ and $C\ge0$, independent of $0<\alpha\le\alpha_0$, such that
$$
P_\alpha V(Y)\le V(Y)-\alpha\frac{2(1-\alpha_0)}{dn}\|Y\|_F^2
+C\alpha\mathbf1_{\{\|Y\|_F\le R\}}.
$$

**Proof.**

Expanding the square and using the independence and centering of $\varepsilon$ gives
$$
P_\alpha V(Y)-V(Y)
=\alpha^2a^2nd+\alpha^2\sum_k\mathbb E_\theta\|\varphi_k\|^2
-2\alpha\sum_k\mathbb E_\theta[y_k^T\varphi_k].
$$
For fixed $Y$, let $\Theta_{k,l}$ be the set of directions for which $k$ is matched to $l$, and set $S_{k,l}=d\int_{\Theta_{k,l}}\theta\theta^T\,d\sigma(\theta)$. These sets partition the sphere for each $k$. By isotropy,
$$
\sum_lS_{k,l}=I,\qquad 0\preceq S_{k,l}\preceq I.
$$
Writing $M=\max_l\|z_l\|$, the squared-gradient term is bounded by
$$
\begin{aligned}
\alpha^2\sum_k\mathbb E_\theta\|\varphi_k\|^2
&=\frac{4\alpha^2}{dn^2}\sum_{k,l}(y_k-z_l)^TS_{k,l}(y_k-z_l)\\
&\le\frac{4\alpha\alpha_0}{dn^2}
\sum_{k,l}\bigl(\|y_k\|^2+2M\|y_k\|+M^2\bigr).
\end{aligned}
$$
The linear term is
$$
-2\alpha\sum_k\mathbb E_\theta[y_k^T\varphi_k]
=-\frac{4\alpha}{dn}\sum_k\|y_k\|^2
+\frac{4\alpha}{dn}\sum_{k,l}y_k^TS_{k,l}z_l.
$$
Its last term is bounded above by $\frac{4\alpha M}{d}\sum_k\|y_k\|$. Combining the bounds, including $\alpha^2a^2nd\le\alpha\alpha_0a^2nd$, yields
$$
P_\alpha V(Y)-V(Y)\le
-\alpha\frac{4(1-\alpha_0)}{dn}\|Y\|_F^2+\alpha r(Y),
$$
where $r(Y)$ is bounded by a constant plus a constant times $\|Y\|_F$. Outside a sufficiently large ball, $r(Y)\le 2(1-\alpha_0)\|Y\|_F^2/(dn)$. On that ball, the excess over the desired negative quadratic bound is uniformly bounded. Choosing $C$ accordingly proves the drift inequality.

**Why this is a beautiful proof.** The identity $\sum_lS_{k,l}=I$, obtained by partitioning directions according to the matching, provides both the negative quadratic drift and the bound $S_{k,l}\preceq I$ needed to control the squared-gradient term. The simple Lyapunov function $\|Y\|_F^2$ therefore controls a noisy, nonsmooth, nonconvex scheme despite the sorting permutations in its gradient.

### Proof 33 — Exponential convergence of the Langevin diffusion in total variation

**Available from:** 2026-12-02

**Source:** A. S. Dalalyan, *Theoretical guarantees for approximate sampling from smooth and log-concave densities*, J. R. Stat. Soc. B 79(3), 2017, pp. 651–676. Lemma 1, stated on p. 654, proof in Appendix A.2.1 (pp. 672–673).

**Setting and hypotheses.**
- $f:\mathbb R^p\to\mathbb R$ is $C^1$ and $m$-strongly convex. This is the first inequality of assumption (1), which I read as $f(\theta')-f(\theta)-\nabla f(\theta)^\top(\theta'-\theta)\ge \tfrac m2\|\theta'-\theta\|_2^2$.
- $\nabla f$ is Lipschitz, so the SDE $dL_t=-\nabla f(L_t)\,dt+\sqrt2\,dW_t$ has a unique strong solution with semigroup $(P_t)_{t\ge0}$.
- $\pi\propto e^{-f}$ is invariant for $(P_t)$.
- $\nu$ is a probability density with $\chi^2(\nu\|\pi)=\int(\nu/\pi-1)^2\,d\pi<\infty$.
- $\|\mu-\mu'\|_{TV}=\sup_A|\mu(A)-\mu'(A)|$.

**Claim.** For all $t\ge0$,
$$\|\nu P_t-\pi\|_{TV}\le \tfrac12\,\chi^2(\nu\|\pi)^{1/2}e^{-mt}.$$

**Admitted result.** The strong convexity gives a spectral gap $\ge m$ for the generator of the diffusion (Chen–Wang 1997; Bakry–Émery). Equivalently, for every $\psi\in L^2(\pi)$,
$$\|P_t\psi-\pi(\psi)\|_{L^2(\pi)}\le e^{-mt}\|\psi-\pi(\psi)\|_{L^2(\pi)}.\tag{$*$}$$
The paper takes this from the literature and I do not reprove it.

**Proof.** Fix a Borel set $A$ and set $\varphi=\mathbf 1_A-\pi(A)$, so $P_t\varphi(x)=P_t(x,A)-\pi(A)$.

1. By definition, $\nu P_t(A)-\pi(A)=\int \nu(x)\,P_t\varphi(x)\,dx$.
2. By invariance of $\pi$, $\int P_t\varphi\,d\pi=\pi(P_t\mathbf 1_A)-\pi(A)=0$. Hence
$$\nu P_t(A)-\pi(A)=\int P_t\varphi(x)\Big(\tfrac{\nu(x)}{\pi(x)}-1\Big)\pi(x)\,dx.$$
3. By Cauchy–Schwarz in $L^2(\pi)$,
$$|\nu P_t(A)-\pi(A)|\le \|P_t\varphi\|_{L^2(\pi)}\,\chi^2(\nu\|\pi)^{1/2}.$$
4. Since $\pi(\varphi)=0$, $(*)$ gives $\|P_t\varphi\|_{L^2(\pi)}\le e^{-mt}\|\varphi\|_{L^2(\pi)}$.
5. Compute $\|\varphi\|^2_{L^2(\pi)}=\pi(A)(1-\pi(A))\le\frac14$.
6. Combining 3–5, $|\nu P_t(A)-\pi(A)|\le \frac12 e^{-mt}\chi^2(\nu\|\pi)^{1/2}$. Take the supremum over $A$. $\square$

**Subtle points.**
- The $\chi^2$ factor in the statement is $\chi^2(\nu\|\pi)^{1/2}$ (square root). The extracted text is garbled here, but the Cauchy–Schwarz computation forces this form.
- The exponent $e^{-mt}$ matches the Ornstein–Uhlenbeck case $f=\frac m2\|x\|^2$, where $m$ is exactly the spectral gap.
- Step 2 uses invariance to insert the centring term. Without it, Cauchy–Schwarz would give no decay.

**Why this is a beautiful proof.** A single duality trick reduces total variation to a variance computation. The $\frac12$ comes for free from the Bernoulli variance $\pi(A)(1-\pi(A))\le\frac14$. Spectral information is converted into a sharp $\chi^2\to TV$ bound in four lines.

### Proof 34 — One-step descent for the LMC algorithm and its stationary bias

**Available from:** 2026-12-02

**Source:** A. S. Dalalyan, *Theoretical guarantees for approximate sampling from smooth and log-concave densities*, J. R. Stat. Soc. B 79(3), 2017, pp. 651–676. Proposition 3 (which strengthens Proposition 1, p. 655), proof on pp. 671–672.

**Hypotheses.**
- $f$ is $C^1$ on $\mathbb R^p$, $m$-strongly convex and $M$-smooth (assumption (1)), with $f^*=\inf f$.
- $\vartheta^{(k+1)}=\vartheta^{(k)}-h\nabla f(\vartheta^{(k)})+\sqrt{2h}\,\xi^{(k+1)}$, with $\xi^{(k)}$ i.i.d. $\mathcal N(0,I_p)$ independent of $\vartheta^{(0)}$.
- $\mathbb E f(\vartheta^{(0)})<\infty$.
- $0<h<2/M$. The paper states $h\le 1/M$, but the argument only uses $h<2/M$.

**Claim.** With $\gamma=mh(2-Mh)$,
$$\mathbb E[f(\vartheta^{(k)})-f^*]\le(1-\gamma)^k\,\mathbb E[f(\vartheta^{(0)})-f^*]+\frac{Mp}{m(2-Mh)}.$$

**Proof.**

*Step 0: auxiliary inequalities.*
- (a) Smoothness: $f(y)\le f(x)+\nabla f(x)^\top(y-x)+\frac M2\|y-x\|^2$. To see this, write $f(y)-f(x)-\nabla f(x)^\top(y-x)=\int_0^1(\nabla f(x+s(y-x))-\nabla f(x))^\top(y-x)\,ds$ and bound the integrand by $Ms\|y-x\|^2$.
- (b) Polyak–Łojasiewicz: strong convexity gives $f(y)\ge f(x)+\nabla f(x)^\top(y-x)+\frac m2\|y-x\|^2$. Minimising the right-hand side over $y$ gives $f^*\ge f(x)-\frac1{2m}\|\nabla f(x)\|^2$, i.e. $\|\nabla f(x)\|^2\ge 2m(f(x)-f^*)$.

*Step 1: one step.* Write $\vartheta=\vartheta^{(k)}$ and $\vartheta^+=\vartheta^{(k+1)}$. Apply (a) with $y-x=-h\nabla f(\vartheta)+\sqrt{2h}\,\xi$:
$$f(\vartheta^+)\le f(\vartheta)-h\|\nabla f(\vartheta)\|^2+\sqrt{2h}\,\nabla f(\vartheta)^\top\xi+\tfrac M2\|{-h}\nabla f(\vartheta)+\sqrt{2h}\,\xi\|^2.$$

*Step 2: expectation.* Since $\xi$ is independent of $\vartheta$ and centred, the linear term vanishes and the cross term in the square vanishes. Also $\mathbb E\|\xi\|^2=p$. Therefore
$$\mathbb E f(\vartheta^+)\le\mathbb E f(\vartheta)-h\Big(1-\tfrac{Mh}2\Big)\mathbb E\|\nabla f(\vartheta)\|^2+Mhp.$$
All expectations are finite because $\nabla f$ is Lipschitz (quadratic growth) and $\vartheta^{(k)}$ has finite second moments by induction.

*Step 3: contraction.* Since $1-Mh/2>0$, apply (b) to get
$$\mathbb E[f(\vartheta^+)-f^*]\le(1-\gamma)\,\mathbb E[f(\vartheta)-f^*]+Mhp,\qquad \gamma=mh(2-Mh).$$
Here $m\le M$, which follows from (a) combined with strong convexity. Hence $\gamma\le Mh(2-Mh)\le1$, and $\gamma>0$.

*Step 4: iteration.* Induction gives
$$\mathbb E[f(\vartheta^{(k)})-f^*]\le(1-\gamma)^k\,\mathbb E[f(\vartheta^{(0)})-f^*]+Mhp\sum_{j<k}(1-\gamma)^j.$$
Bound the geometric sum by $1/\gamma$. Then $Mhp/\gamma=Mp/(m(2-Mh))$. $\square$

**Subtle points.**
- Order matters: use the PL bound (b) only after taking expectations in Step 2, and only when the coefficient of $\mathbb E\|\nabla f\|^2$ is non-positive. This needs $Mh<2$.
- The stationary bias $Mp/(m(2-Mh))$ is of order $\kappa p$ (with $\kappa=M/m$), independent of $h$. The chain does not converge to a minimiser, but it stays in a region of controlled size.
- I do not reproduce inequality (31) of the paper, since it is unreadable in the extraction.

**Why this is a beautiful proof.** This is the stochastic analogue of the textbook gradient-descent analysis, adapted at no extra cost to the noise. The only differences are the additive $Mhp$, coming from the Gaussian second moment, and the Gaussian cancellation of the linear term. It shows that the unadjusted chain does not blow up as soon as $h<1/M$, with no Metropolis correction.

### Proof 35 — Kullback–Leibler distance between the Langevin diffusion and its Euler discretization

**Available from:** 2026-12-02

**Source:** A. S. Dalalyan, *Theoretical guarantees for approximate sampling from smooth and log-concave densities*, J. R. Stat. Soc. B 79(3), 2017, pp. 651–676. Lemma 2, stated on p. 656, proof on p. 673 (using Corollary 4, p. 672). The constants in the extraction of (12) are unreadable. The explicit constants below are my own reconstruction, and I checked that the last term agrees with the visible $pKM^2h^2/4$.

**Hypotheses.**
- $f$ is $C^1$, with $\nabla f$ $M$-Lipschitz, and $\theta^*$ is a stationary point ($\nabla f(\theta^*)=0$).
- $f$ is $m$-strongly convex, so that $f\ge f^*$ (this is used in the one-step descent).
- $h\le 1/(aM)$ with $a\ge1$, $T=Kh$, and the initial value $\vartheta^{(0)}$ has $\mathbb E\|\vartheta^{(0)}-\theta^*\|^2<\infty$.
- $D$ is the piecewise-constant-drift diffusion $dD_t=-\nabla f(D_{kh})\,dt+\sqrt2\,dW_t$ on $[kh,(k+1)h)$. Its values at the times $kh$ have the law of the LMC iterates.

**Admitted result (Girsanov, as in formula (11)).** Under the linear-growth condition on the drift, and with the same initial law,
$$\mathrm{KL}=\tfrac14\int_0^T\mathbb E\big\|\nabla f(D_t)+b_t(D)\big\|^2dt,$$
the expectation being under the law of $D$. This is the KL of the law of $D$ with respect to that of $L$. For the total-variation application only the symmetric Pinsker bound is used, so the direction does not matter.

**Claim.**
$$\mathrm{KL}\le \frac{aM^3h^2}{12(2a-1)}\,\mathbb E\|\vartheta^{(0)}-\theta^*\|^2+\frac{aM^3Kh^3p}{6(2a-1)}+\frac{M^2Khp\,h}{4}.$$

**Proof.**

*Step 1: reduce to a path increment.* Here $b_t(D)=-\nabla f(D_{kh})$ on $[kh,(k+1)h)$. By Lipschitz continuity,
$$\mathrm{KL}\le\frac{M^2}4\sum_{k=0}^{K-1}\int_{kh}^{(k+1)h}\mathbb E\|D_t-D_{kh}\|^2dt.$$

*Step 2: the increment.* For $t\in[kh,(k+1)h)$, $D_t-D_{kh}=-(t-kh)\nabla f(D_{kh})+\sqrt2(W_t-W_{kh})$. The Brownian increment is independent of $D_{kh}$ and centred, so
$$\mathbb E\|D_t-D_{kh}\|^2=(t-kh)^2\mathbb E\|\nabla f(D_{kh})\|^2+2p(t-kh).$$
Integrate over $[kh,(k+1)h]$: $\frac{h^3}3\mathbb E\|\nabla f(\vartheta^{(k)})\|^2+ph^2$. Therefore
$$\mathrm{KL}\le\frac{M^2h^2}{12}\Big(h\sum_{k<K}\mathbb E\|\nabla f(\vartheta^{(k)})\|^2\Big)+\frac{M^2Kph^2}4.$$

*Step 3: bound the gradient sum.* From the one-step inequality of Proof 34 (see Step 2 there),
$$h\Big(1-\tfrac{Mh}2\Big)\mathbb E\|\nabla f(\vartheta^{(k)})\|^2\le\mathbb E[f(\vartheta^{(k)})-f(\vartheta^{(k+1)})]+Mhp.$$
Since $h\le1/(aM)$, $1-\frac{Mh}2\ge\frac{2a-1}{2a}$. Summing over $k$ telescopes:
$$h\sum_{k<K}\mathbb E\|\nabla f(\vartheta^{(k)})\|^2\le\frac{2a}{2a-1}\big(\mathbb E f(\vartheta^{(0)})-f^*+KMhp\big).$$
(We used $\mathbb E f(\vartheta^{(K)})\ge f^*$.)

*Step 4: initial term.* With $\nabla f(\theta^*)=0$ and smoothness, $f(\vartheta^{(0)})-f^*\le f(\vartheta^{(0)})-f(\theta^*)\le\frac M2\|\vartheta^{(0)}-\theta^*\|^2$. Hence
$$h\sum\mathbb E\|\nabla f\|^2\le\frac{a}{2a-1}\big(M\,\mathbb E\|\vartheta^{(0)}-\theta^*\|^2+2KMhp\big).$$

*Step 5: conclude.* Substitute into Step 2. $\square$

**Subtle points.**
- Girsanov is admitted, and the Novikov-type condition is the linear growth of $b$.
- The factor $\frac{2a-1}{a}$ comes from $2-Mh\ge2-1/a$. For $a=1$ it equals 1; the paper notes that the slightly larger $a$ it recommends makes it close to 2.
- The two error terms scale differently. The $h^2$ term (path variance) dominates the $h^3$ term (gradient size), which is why the leading rate is $pTM^2h$.

**Why this is a beautiful proof.** Girsanov converts a statement about whole path laws into a one-line moment computation. The gradient-descent descent lemma, already proved for the LMC chain, then controls the accumulated gradients. Two tools, previously unrelated, fit together exactly.

### Proof 36 — Kullback–Leibler distance between log-concave approximations

**Available from:** 2026-12-02

**Source:** A. S. Dalalyan, *Theoretical guarantees for approximate sampling from smooth and log-concave densities*, J. R. Stat. Soc. B 79(3), 2017, pp. 651–676. Lemma 3, p. 660. The extracted statement is garbled (tildes and the direction of the KL are lost). I use the version consistent with the visible proof: the inequality $f\le\tilde f$ and expectations under the target $\pi$.

**Hypotheses.**
- $f,\tilde f:\mathbb R^p\to\mathbb R$ with $f\le\tilde f$ everywhere.
- $e^{-f}$ and $e^{-\tilde f}$ are integrable.
- $\pi\propto e^{-f}$ and $\tilde\pi\propto e^{-\tilde f}$, with normalising constants $Z$ and $\tilde Z$.
- $g=\tilde f-f\ge0$, with $\mathbb E_\pi g^2<\infty$ (otherwise the bound is trivial).

**Claim.**
$$\mathrm{KL}(P_\pi\|P_{\tilde\pi})\le\tfrac12\,\mathbb E_\pi[g^2],\qquad\text{hence}\qquad \|P_\pi-P_{\tilde\pi}\|_{TV}\le\tfrac12\big(\mathbb E_\pi g^2\big)^{1/2}.$$

**Proof.**

1. We have $\log\frac{\pi}{\tilde\pi}=g+\log\frac{\tilde Z}{Z}$.
2. Moreover $\frac{\tilde Z}{Z}=\int e^{-g}\,d\pi=\mathbb E_\pi e^{-g}$. Therefore
$$\mathrm{KL}(P_\pi\|P_{\tilde\pi})=\mathbb E_\pi g+\log\mathbb E_\pi e^{-g}.$$
3. Using $\log u\le u-1$ gives $\mathrm{KL}\le\mathbb E_\pi[g+e^{-g}-1]$.
4. For $g\ge0$, Taylor with Lagrange remainder gives $e^{-g}\le1-g+\frac{g^2}2$ (the remainder $\frac{g^2}2e^{-\xi}\le\frac{g^2}2$). This gives $\mathrm{KL}\le\frac12\mathbb E_\pi g^2$.
5. Pinsker's inequality $\|\cdot\|_{TV}\le\sqrt{\mathrm{KL}/2}$ gives $\sqrt{\frac14\mathbb E_\pi g^2}$. $\square$

**Subtle points.**
- Both hypotheses, $g\ge0$ and the direction $\mathrm{KL}(P_\pi\|P_{\tilde\pi})$, matter. The inequality $e^{-g}\le1-g+g^2/2$ fails for $g<0$. The relevant case in the paper is the strongly log-concave approximation $\tilde f=f+$ a nonnegative penalty (formula (18)).
- The text of Section 4.3 states the lemma only as a bound by $\|f-\tilde f\|_\infty$, a consequence of the $L^2(\pi)$ bound.
- Normalising constants cancel only up to the term $\log(\tilde Z/Z)$, which is exactly what steps 2–4 control.

**Why this is a beautiful proof.** The proof removes the intractable normalising constants by recognising their ratio as an expectation. Then the elementary inequality $\log u\le u-1$ and a second-order Taylor bound do all the work. The $L^2(\pi)$ bound it produces is what allows a non-strongly log-concave target to be replaced by a strongly log-concave surrogate.


### Proof 37 -- Tightness of the normalized sum implies finite variance

**Available from:** 2026-12-06

**Source:** A. Brown, J.S. Rosenthal, and Q. Zhou, *Markov Chain CLTs: Resolving Open Questions*, ArXiv. 

This question and proof have not been generated by an AI. 

The following is a particular case of their theorem which states necessary and sufficient conditions for a Markov chain CLT to hold. 

**Statement**: Let $X,X_1,X_2,\ldots$ be iid centered random variables such that $\mathbb E|X_1|<\infty$. Assume that $(X_1+\cdots+X_n)/\sqrt{n}$ is tight. Show that $\mathbb E[X^2]<\infty$.

  

**Proof**: Let $X'_1,X'_2,\ldots$ be an independent copy of $X_1,X_2,\ldots$ and define $Y_i=X_i-X'_i$ and $S_n=Y_1+\ldots+Y_n$. Since the normalized sum of the $(X_i)$ is tight, so is $S_n/\sqrt{n}$. Then, Prohorov's theorem implies the existence of a sequence $(n_k)$ such that $S_{n_k}/\sqrt{n_k}\stackrel{\mathcal{L}}{\rightarrow}S$.

Define $\varphi(u)=\mathbb{E}[\mathrm{e}^{iuY_1}]$ and $\psi(u)=\mathbb{E}[\mathrm{e}^{iuS}]$. Since $Y_1$ and $-Y_1$ have the same law, $\varphi(u)= \overline{\varphi(u)}$ and thus, $\varphi$ take values in $\mathbb{R}$.    Then, $\mathbb{E}[\mathrm{e}^{iu S_n/\sqrt{n}}]=\phi(u/\sqrt{n})^n=\mathbb{E}[\cos(uY_1/\sqrt{n})]^n$. Setting $n=n_k$, and letting $k$ goes to infinity, we obtain that $\psi$ takes values in $\mathbb{R}$ and recalling that $\psi$ is continuous at $0$ and $\psi(0)=1$, there exists $u\in \mathbb{R}\setminus\{0\}$ such that $\psi(u)>0$. Then we have 
$$
\lim_{k \to \infty}n_k \log \mathbb{E}[\cos(uY_1/\sqrt{n_k})] = \log \psi(u)
$$

Let $\ell'<\log \psi(u)$. Then, for sufficiently large $k$,
$$
\ell' \leq n_k \log \mathbb{E}[\cos(uY_1/\sqrt{n_k})] \leq n_k (\mathbb{E}[\cos(uY_1/\sqrt{n_k})] -1)
$$
from which we deduce by Fatou's lemma,
$$
\frac{1}{2} u^2 \mathbb{E}[Y_1^2]=\mathbb{E}\left[\liminf_k n_k(1-\cos(uY_1/\sqrt{n_k}))\right] \leq \liminf_k \mathbb{E}\left[ n_k(1-\cos(uY_1/\sqrt{n_k}))\right] \leq -\ell'
$$
The proof is concluded by writing
$$
2\mathbb E[X_1^2] = \mathbb E[X_1^2 + X_1'^2] = \mathbb E[Y_1^2] + 2\mathbb E[X_1 X'_1] = \mathbb E[Y_1^2] <\infty
$$
where we have used that $X_1X'_1$ is integrable and centered.

**Why this is a beautiful proof**. The symmetrisation trick allows to deal with real-valued characteristic functions and to use Fatou's lemma to conclude. The proof is short and elegant, and it is a nice application of Prohorov's theorem.