## Annonce

**Available from:** 2026-12-03

### Statement

Let $\pi(x)=\frac{e^{-x^2/2}}{\sqrt{2\pi}}$ be the density of the standard normal distribution $N(0,1)$.
Which of the following assertions are true?

1. **(a)** $\pi(\mathrm{d}x)\delta_{2x}(\mathrm{d}y)=\pi(\mathrm{d}y)\delta_{y/2}(\mathrm{d}x)$.
2. **(b)** If $X\sim N(0,1)$, then $Y=X/2$ has density $y\mapsto \pi(y/2)/2$.
3. **(c)** If $(X,Y)\sim\pi(\mathrm{d}x)\delta_{2x}(\mathrm{d}y)$, then $Y\sim N(0,4)$ and $Y=2X$.
4. **(d)** $\pi(\mathrm{d}x)\delta_x(\mathrm{d}y)=\pi(\mathrm{d}y)\delta_y(\mathrm{d}x)$.
5. **(e)** $\pi(\mathrm{d}x)\delta_{2x}(\mathrm{d}y)=\pi(\mathrm{d}y)\delta_{2y}(\mathrm{d}x)$.
6. **(f)** If $X\sim N(0,1)$, then $Y=X/2$ has density $y\mapsto 2\pi(2y)$.
7. **(g)** If $(X,Y)\sim\pi(\mathrm{d}x)\delta_{2x}(\mathrm{d}y)$, then $Y\sim N(0,2)$ and $Y=2X$.

### Answer
The true assertions are **(c), (d), and (f)**.

Under $\pi(\mathrm{d}x)\delta_{2x}(\mathrm{d}y)$, we have $X\sim N(0,1)$ and $Y=2X$ almost surely. Therefore $Y\sim N(0,4)$: **(c)** is true and **(g)** is false.

For **(a)**, the $y$-marginal on the left is $N(0,4)$, whereas the $y$-marginal on the right is $N(0,1)$, so the measures differ. For **(e)**, the left-hand measure is supported on $y=2x$ and the right-hand measure on $x=2y$; these lines intersect only at the origin, which has zero mass. Thus **(e)** is also false.

Both sides of **(d)** are the law of $(X,X)$, so they are equal. Finally, the change of variables $x=2y$ gives the density of $Y=X/2$ as $2\pi(2y)$. Hence **(f)** is true and **(b)** is false.

## Annonce

**Available from:** 2026-12-03

### Statement

Let $\pi\ne\phi$ be two positive probability densities on $\mathbb R$ such that, for some $\epsilon>0$,
$$\pi(x)\ge\epsilon\phi(x)\qquad\text{for all }x\in\mathbb R.$$
Assume that we can sample from $\phi$, and define the Markov kernels
$$
\begin{aligned}
P_0(x,\mathrm{d}y)
&=\frac{\epsilon\phi(x)}{\pi(x)}\phi(y)\,\mathrm{d}y
 +\left(1-\frac{\epsilon\phi(x)}{\pi(x)}\right)\delta_x(\mathrm{d}y),\\
P_1(x,\mathrm{d}y)
&=\alpha(x,y)\phi(y)\,\mathrm{d}y
 +\left(1-\int\alpha(x,z)\phi(z)\,\mathrm{d}z\right)\delta_x(\mathrm{d}y),
\end{aligned}
$$
where $\alpha(x,y)=\min\left\{\frac{\pi(y)\phi(x)}{\pi(x)\phi(y)},1\right\}$.

Which of the following assertions are true?

1. **(a)** $P_0$ is $\pi$-reversible.
2. **(b)** $P_0$ is $\phi$-reversible.
3. **(c)** $P_1$ is $\pi$-reversible.
4. **(d)** $P_0$ has a unique invariant probability measure, $\pi$.
5. **(e)** $\phi$ is an invariant distribution for $P_0$.



### Answer
The true assertions are **(a), (c), and (d)**.

For **(a)**, the off-diagonal part of $\pi(\mathrm{d}x)P_0(x,\mathrm{d}y)$ has density $\epsilon\phi(x)\phi(y)$, which is symmetric. The remaining part is supported on the diagonal, so $P_0$ is $\pi$-reversible.

For **(c)**, the off-diagonal density of $\pi(\mathrm{d}x)P_1(x,\mathrm{d}y)$ is
$$
\pi(x)\phi(y)\alpha(x,y)
=\min\{\pi(x)\phi(y),\pi(y)\phi(x)\},
$$
which is symmetric. The diagonal part is symmetric as well, so $P_1$ is $\pi$-reversible.

To prove **(d)**, set $w(x)=\epsilon\phi(x)/\pi(x)>0$ and let $\mu$ be any invariant probability measure for $P_0$. With $c=\int w(x)\,\mu(\mathrm{d}x)>0$, invariance gives
$$w(y)\,\mu(\mathrm{d}y)=c\,\phi(y)\,\mathrm{d}y.$$
Consequently $\mu(\mathrm{d}y)=(c/\epsilon)\pi(y)\,\mathrm{d}y$. Since $\mu$ and $\pi$ are probability measures, $\mu=\pi$.

Thus **(e)** is false because $\phi\ne\pi$ and $\pi$ is the unique invariant probability. Assertion **(b)** is false too: reversibility with respect to $\phi$ would imply that $\phi$ is invariant.

## Annonce

**Available from:** 2026-12-04

### Statement

Let $X$ and $Z$ be independent standard normal random variables. Fix $\rho\in(0,1)$ and define
$$Y=\rho X+\sqrt{1-\rho^2}\,Z.$$
Write $\pi$ for the standard normal density and $q(y\mid x)$ for the conditional density of $Y$ given $X=x$.

Which of the following assertions are true?

1. **(a)** $\pi(x)q(y\mid x)=\pi(y)q(x\mid y)$ for all $x,y\in\mathbb R$.
2. **(b)** Given $X=x$, $Y$ has distribution $N(\rho x,1-\rho^2)$.
3. **(c)** $X$ and $Y$ are independent.
4. **(d)** $Y-X$ has distribution $N(0,2(1-\rho))$.
5. **(e)** $X+Y$ and $X-Y$ are independent.
6. **(f)** $\pi(x)q(y\mid x)\,\mathrm{d}x\,\mathrm{d}y=\pi(\mathrm{d}y)\delta_{\rho y}(\mathrm{d}x)$.
7. **(g)** $X$ and $Y-X$ are independent.

### Answer

The true assertions are **(a), (b), (d), and (e)**.

By construction, $Y\mid X=x$ is $N(\rho x,1-\rho^2)$, proving **(b)**. The pair $(X,Y)$ is jointly Gaussian with mean zero, unit marginal variances and covariance $\rho$. Its joint density is proportional to
$$\exp\left(-\frac{x^2-2\rho xy+y^2}{2(1-\rho^2)}\right),$$
which is symmetric in $x$ and $y$. This proves **(a)**. Since $\operatorname{Cov}(X,Y)=\rho>0$, **(c)** is false.

The difference $Y-X$ is Gaussian with variance $1+1-2\rho=2(1-\rho)$, proving **(d)**. Moreover, $X+Y$ and $X-Y$ are jointly Gaussian and
$$\operatorname{Cov}(X+Y,X-Y)=\operatorname{Var}(X)-\operatorname{Var}(Y)=0.$$
They are therefore independent, proving **(e)**. In contrast, $\operatorname{Cov}(X,Y-X)=\rho-1\ne0$, so **(g)** is false.

Finally, the left-hand measure in **(f)** has a density on $\mathbb R^2$, whereas the right-hand measure is concentrated on the line $x=\rho y$. The two measures cannot be equal.

## Annonce

**Available from:** 2026-12-04

### Statement

Let $\pi$ and $q$ be strictly positive probability densities on $\mathbb R$, distinct on a set of positive Lebesgue measure. Assume that, for some $\epsilon\in(0,1)$,
$$q(x)\ge\epsilon\pi(x)\qquad\text{for all }x\in\mathbb R.$$
Consider the independent Metropolis kernel
$$
P(x,\mathrm{d}y)=\alpha(x,y)q(y)\,\mathrm{d}y+
\left(1-\int\alpha(x,z)q(z)\,\mathrm{d}z\right)\delta_x(\mathrm{d}y),
\qquad
\alpha(x,y)=\min\left\{1,\frac{\pi(y)q(x)}{\pi(x)q(y)}\right\}.
$$
Here $\|\mu-\nu\|_{\mathrm{TV}}=\sup_A|\mu(A)-\nu(A)|$.

Which of the following assertions are true?

1. **(a)** $P$ is reversible with respect to $\pi$.
2. **(b)** $P(x,A)\ge\epsilon\pi(A)$ for every $x$ and every measurable set $A$.
3. **(c)** For every initial probability distribution $\mu$ and every $n\ge0$, $\|\mu P^n-\pi\|_{\mathrm{TV}}\le(1-\epsilon)^n$.
4. **(d)** $q$ is an invariant probability distribution for $P$.
5. **(e)** Every proposed move is accepted: $\alpha(x,y)=1$ for all $x,y$.
6. **(f)** For every $x$, the probability measure $P(x,\cdot)$ has a density with respect to Lebesgue measure.

### Answer

The true assertions are **(a), (b), and (c)**.

For **(a)**, the off-diagonal density of $\pi(\mathrm{d}x)P(x,\mathrm{d}y)$ is
$$\pi(x)q(y)\alpha(x,y)=\min\{\pi(x)q(y),\pi(y)q(x)\},$$
which is symmetric in $x$ and $y$. The diagonal part is symmetric too, so $P$ is $\pi$-reversible and $\pi$ is invariant.

For **(b)**, the assumption gives both $q(y)\ge\epsilon\pi(y)$ and $q(x)/\pi(x)\ge\epsilon$. Therefore
$$q(y)\alpha(x,y)=\min\left\{q(y),\pi(y)\frac{q(x)}{\pi(x)}\right\}\ge\epsilon\pi(y).$$
Integrating over $A$ proves the minorization; the holding term is nonnegative.

For **(c)**, write $P(x,\cdot)=\epsilon\pi(\cdot)+(1-\epsilon)R(x,\cdot)$ for a Markov kernel $R$. Invariance of $\pi$ for $P$ also gives $\pi R=\pi$. Thus, using contraction of total variation by a Markov kernel,
$$\|\mu P^n-\pi\|_{\mathrm{TV}}\le(1-\epsilon)^n\|\mu-\pi\|_{\mathrm{TV}}\le(1-\epsilon)^n.$$
The bound also implies that $\pi$ is the unique invariant probability. Since $q$ and $\pi$ are not equal almost everywhere, **(d)** is false.

Finally, $r=\pi/q$ is not almost everywhere constant. There is an $x$ for which $r(y)<r(x)$ on a set of positive $q$-measure. At such an $x$, some proposals have $\alpha(x,y)=r(y)/r(x)<1$, so **(e)** is false. Their rejection gives $P(x,\{x\})>0$; hence $P(x,\cdot)$ has an atom and **(f)** is false.

## Annonce

**Available from:** 2026-12-04

### Statement

A Markov chain $(X_n)$ takes values in $\mathbb Z$. At each step, independently of the past, it moves one position to the right with probability $1/2$ and one position to the left with probability $1/2$.

1. Write its transition kernel $P(x,\mathrm{d}y)$ using Dirac measures.
2. For a subset $A\subseteq\mathbb Z$, write $P(x,A)$.
3. If $X_0=0$, what is the probability that $X_2=0$?

### Answer

From $x$, the next position is $x+1$ or $x-1$, each with probability $1/2$. Therefore
$$P(x,\mathrm{d}y)=\frac12\delta_{x+1}(\mathrm{d}y)+\frac12\delta_{x-1}(\mathrm{d}y).$$
For any $A\subseteq\mathbb Z$,
$$P(x,A)=\frac12\mathbf 1_A(x+1)+\frac12\mathbf 1_A(x-1).$$
Starting from $0$, there are two ways to return in two steps: right then left, or left then right. Each has probability $1/4$, so $\mathbb P(X_2=0\mid X_0=0)=1/2$.

## Annonce

**Available from:** 2026-12-04

### Statement

A Markov chain $(X_n)$ takes values in $\mathbb R$. At each step, independently of the past, it stays at its current position with probability $1/4$. Otherwise, with probability $3/4$, its new position is drawn independently from the standard normal distribution, whose density is denoted by $\phi$.

1. Write the transition kernel $P(x,\mathrm{d}y)$.
2. What is $P(x,\{x\})$?
3. Express $P(x,(0,\infty))$ in terms of $x$.

### Answer

The transition is a mixture of a point mass at the current position and a fresh Gaussian draw:
$$P(x,\mathrm{d}y)=\frac14\delta_x(\mathrm{d}y)+\frac34\phi(y)\,\mathrm{d}y.$$
The Gaussian distribution has no atoms, so $P(x,\{x\})=1/4$. By symmetry, a standard normal draw is positive with probability $1/2$. Thus
$$P(x,(0,\infty))=\frac14\mathbf 1_{\{x>0\}}+\frac34\cdot\frac12
=\frac14\mathbf 1_{\{x>0\}}+\frac38.$$

## Annonce

**Available from:** 2026-12-04

### Statement

A chain on $\mathbb R$ is defined by $X_{n+1}=U_{n+1}$, where the $U_n$ are independent and uniformly distributed on $[-1,1]$, independently of $X_0$. Let $\lambda$ be Lebesgue measure and define $\varphi(A)=\lambda(A\cap[-1,1])$.

A kernel is $\varphi$-irreducible if, for every measurable $A$ with $\varphi(A)>0$ and every $x$, there is an $n\ge1$ such that $P^n(x,A)>0$.

1. Write the transition kernel and find a stationary probability distribution $\pi$.
2. Is the kernel $\varphi$-irreducible? Is it $\lambda$-irreducible?
3. For every real-valued measurable $f$ with $\int|f|\,\mathrm{d}\pi<\infty$, does the strong law
$$\frac1n\sum_{k=0}^{n-1}f(X_k)\longrightarrow\int f\,\mathrm{d}\pi\quad\text{almost surely}$$
hold when $X_0\sim\pi$? Does it hold for any initial distribution?

### Answer

The kernel and stationary distribution are
$$P(x,\mathrm{d}y)=\frac12\mathbf 1_{[-1,1]}(y)\,\mathrm{d}y,
\qquad \pi(\mathrm{d}y)=\frac12\mathbf 1_{[-1,1]}(y)\,\mathrm{d}y.$$
For every $x$, $P(x,A)=\varphi(A)/2$, so the kernel is $\varphi$-irreducible in one step. It is not $\lambda$-irreducible: from $x=0$, the set $(2,3)$ is never reached, although it has positive Lebesgue measure.

From time $1$ onward, the chain is an independent sequence with law $\pi$. The strong law for independent identically distributed variables therefore gives the displayed convergence for every initial distribution, including $\pi$. The single initial term $f(X_0)/n$ tends to zero almost surely.

## Annonce

**Available from:** 2026-12-04

### Statement

A chain on $\mathbb R$ stays at its current position with probability $p\in(0,1)$; otherwise it makes a fresh independent $N(0,1)$ draw. Let $\pi$ be the standard normal law and let $\varphi$ be Lebesgue measure.

1. Write $P(x,\mathrm{d}y)$ and verify that $\pi$ is stationary.
2. Is $P$ $\varphi$-irreducible in the sense that every set of positive $\varphi$-measure is reachable from every starting point?
3. For every real-valued measurable $f$ with $\int|f|\,\mathrm{d}\pi<\infty$, does
$$\frac1n\sum_{k=0}^{n-1}f(X_k)\longrightarrow\int f\,\mathrm{d}\pi\quad\text{almost surely}$$
hold from the stationary distribution? From every initial distribution?

### Answer

If $g$ is the standard normal density, the kernel is
$$P(x,\mathrm{d}y)=p\,\delta_x(\mathrm{d}y)+(1-p)g(y)\,\mathrm{d}y.$$
Integrating against $\pi$ gives $\pi P=p\pi+(1-p)\pi=\pi$. Because $g$ is strictly positive, $P(x,A)\ge(1-p)\pi(A)>0$ for every $x$ and every set $A$ of positive Lebesgue measure. Thus $P$ is $\varphi$-irreducible.

The strong law holds both under $\pi$ and from any initial distribution. For example, each fresh draw starts a new independent cycle; the cycle lengths are geometric with finite mean and are independent of their Gaussian values. The strong law for these cycles gives the limit $\pi(f)$. The initial holding time is almost surely finite, so it does not change the limit. No aperiodicity assumption needs to be added to this construction.

## Annonce

**Available from:** 2026-12-04

### Statement

Consider the deterministic chain on $\mathbb R$ given by $X_{n+1}=-X_n$. Let $\pi$ be the standard normal law and $\varphi$ Lebesgue measure.

1. Write the transition kernel and verify that $\pi$ is stationary.
2. Is the kernel $\varphi$-irreducible?
3. Does the strong law
$$\frac1n\sum_{k=0}^{n-1}f(X_k)\longrightarrow\int f\,\mathrm{d}\pi\quad\text{almost surely}$$
hold for every real-valued measurable $f$ with $\int|f|\,\mathrm{d}\pi<\infty$, when $X_0\sim\pi$? Does it hold for every initial distribution?

### Answer

Here $P(x,\mathrm{d}y)=\delta_{-x}(\mathrm{d}y)$. The standard normal law is symmetric, so the law of $-X_0$ is again $\pi$ when $X_0\sim\pi$; hence $\pi$ is stationary.

The kernel is not $\varphi$-irreducible: starting from $0$, the chain remains at $0$ and never reaches $(1,2)$, a set of positive Lebesgue measure.

For any initial value, the path alternates between $X_0$ and $-X_0$, and
$$\frac1n\sum_{k=0}^{n-1}f(X_k)\longrightarrow\frac{f(X_0)+f(-X_0)}2.$$
Take $f(x)=x^2$. The limit is $X_0^2$, whereas $\pi(f)=1$. Under $X_0\sim\pi$, these are unequal almost surely, so the strong law fails even from stationarity. It also fails from the initial distribution $\delta_0$. Stationarity alone does not ensure the required law of large numbers.

## Annonce

**Available from:** 2026-12-04

### Statement

Let $\pi$ be the standard normal law with density $g$, and let $\varphi$ be Lebesgue measure on $\mathbb R$. Define
$$a(x)=
\begin{cases}
2^{-(k+1)},&x=k\text{ for some integer }k\ge1,\\
1,&\text{otherwise}.
\end{cases}$$
From $x$, a chain draws a fresh independent $N(0,1)$ value with probability $a(x)$; otherwise it moves to $x+1$.

1. Write the kernel, show that $\pi$ is stationary, and determine whether the kernel is $\varphi$-irreducible.
2. For every real-valued measurable $f$ with $\int|f|\,\mathrm{d}\pi<\infty$, does the strong law
$$\frac1n\sum_{k=0}^{n-1}f(X_k)\longrightarrow\int f\,\mathrm{d}\pi\quad\text{almost surely}$$
hold when $X_0\sim\pi$?
3. Does it hold for every initial distribution? Consider $X_0=1$ and $f=\mathbf 1_{[1,\infty)}$.

### Answer

The kernel is
$$P(x,\mathrm{d}y)=a(x)g(y)\,\mathrm{d}y+(1-a(x))\delta_{x+1}(\mathrm{d}y).$$
The exceptional set $\{1,2,\ldots\}$ has $\pi$-measure zero. Thus, if $X_0\sim\pi$, the chain makes a fresh Gaussian draw at every step almost surely. In particular $\pi$ is stationary, and the chain is an independent sequence with law $\pi$ under this initial distribution. The independent strong law proves the displayed limit.

For every $x$, $a(x)>0$. If $\varphi(A)>0$, then $\pi(A)>0$ because $g$ is strictly positive, and $P(x,A)\ge a(x)\pi(A)>0$. Hence $P$ is $\varphi$-irreducible.

Nevertheless, starting from $1$, the probability of never making a Gaussian draw is
$$\prod_{k=1}^{\infty}\left(1-2^{-(k+1)}\right)>0.$$
The product is positive because the sum of its subtracted terms is finite. On that event, $X_n=n+1$ for every $n$, so the time average of $\mathbf 1_{[1,\infty)}(X_n)$ is $1$. But $\pi([1,\infty))<1$. Thus the strong law fails from $\delta_1$.

This example shows that $\varphi$-irreducibility and a stationary probability alone do not guarantee this strong law from every starting point.
